import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/app/lib/admin-auth";
import db from "@/app/lib/db";
import { processPhoto } from "@/app/lib/photo-processing";
import { uploadToR2, r2KeysFor } from "@/app/lib/r2";
import { serializePhoto } from "@/app/lib/photo-feed";
import { revalidatePhotoCaches } from "./photo-cache";
import { deletePhotos } from "./photo-deletion";
import { photoInclude } from "./photo-records";

export const runtime = "nodejs";
export const maxDuration = 60;

function parseCategorySlugs(raw: FormDataEntryValue | null): string[] {
  if (!raw || typeof raw !== "string") return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed.filter((s) => typeof s === "string");
    } catch {
      // fall through
    }
  }
  return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
}

function nonEmptyString(value: FormDataEntryValue | null): string | null {
  return typeof value === "string" && value ? value : null;
}

function optionalDate(value: FormDataEntryValue | null): Date | null {
  const text = nonEmptyString(value);
  return text ? new Date(text) : null;
}

function isTruthyFlag(value: FormDataEntryValue | null): boolean {
  return value === "true" || value === "1";
}

function badRequest(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

async function uploadPhotoImages(id: string, file: File) {
  const processed = await processPhoto(Buffer.from(await file.arrayBuffer()));
  const keys = r2KeysFor(id);
  const [image, thumbUrl, microUrl] = await Promise.all([
    uploadToR2(keys.full, processed.full, "image/jpeg"),
    uploadToR2(keys.thumb, processed.thumb, "image/jpeg"),
    uploadToR2(keys.micro, processed.micro, "image/jpeg"),
  ]);
  const media = { image, thumbUrl, microUrl, width: processed.width, height: processed.height, color: processed.color };
  return { processed, media };
}

function categoryRefs(slugs: string[]) {
  return slugs.map((slug) => ({ slug }));
}

function editableFieldUpdates(formData: FormData) {
  const title = formData.get("title");
  const description = formData.get("description");
  const slug = nonEmptyString(formData.get("slug"));
  const createdAt = optionalDate(formData.get("createdAt"));
  return {
    ...(typeof title === "string" && { title }),
    ...(typeof description === "string" && { description }),
    ...(slug && { slug }),
    ...(createdAt && { createdAt }),
    ...(formData.has("inGallery") && { inGallery: isTruthyFlag(formData.get("inGallery")) }),
    ...(formData.has("categories") && {
      categories: { set: categoryRefs(parseCategorySlugs(formData.get("categories"))) },
    }),
  };
}

export async function GET(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const photo = await db.photograph.findUnique({ where: { id }, include: photoInclude });
    if (!photo) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ photo: serializePhoto(photo) });
  }

  const photos = await db.photograph.findMany({
    orderBy: { createdAt: "desc" },
    include: photoInclude,
  });
  return NextResponse.json({ photos: photos.map((p) => serializePhoto(p)) });
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const title = nonEmptyString(formData.get("title"));
  const slug = nonEmptyString(formData.get("slug"));
  const file = formData.get("image");
  if (!title) return badRequest("Title is required");
  if (!slug) return badRequest("Slug is required");
  if (!(file instanceof File)) return badRequest("Image file is required");

  const id = `${slug}-${Date.now().toString(36)}`;
  const { processed, media } = await uploadPhotoImages(id, file);
  const description = formData.get("description");
  const inGalleryRaw = formData.get("inGallery");
  const categorySlugs = parseCategorySlugs(formData.get("categories"));

  const photo = await db.photograph.create({
    data: {
      id,
      title,
      slug,
      ...media,
      description: typeof description === "string" ? description : "",
      camera: nonEmptyString(formData.get("camera")) ?? processed.camera ?? null,
      takenAt: optionalDate(formData.get("takenAt")) ?? processed.takenAt ?? null,
      // Field is optional; absent → default to true (matches DB default).
      inGallery: inGalleryRaw == null || isTruthyFlag(inGalleryRaw),
      createdAt: optionalDate(formData.get("createdAt")) ?? new Date(),
      ...(categorySlugs.length > 0 && { categories: { connect: categoryRefs(categorySlugs) } }),
    },
    include: photoInclude,
  });

  revalidatePhotoCaches();

  return NextResponse.json({ success: true, photo: serializePhoto(photo) });
}

export async function PUT(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const id = nonEmptyString(formData.get("id"));
  if (!id) return badRequest("Missing id");

  const existing = await db.photograph.findUnique({ where: { id } });
  if (!existing) return badRequest("Not found", 404);

  const file = formData.get("image");
  const replacement = file instanceof File && file.size > 0 ? await uploadPhotoImages(id, file) : null;

  const photo = await db.photograph.update({
    where: { id },
    data: {
      ...editableFieldUpdates(formData),
      ...replacement?.media,
      camera: nonEmptyString(formData.get("camera")) ?? (replacement?.processed.camera || existing.camera),
      takenAt: optionalDate(formData.get("takenAt")) ?? (replacement?.processed.takenAt || existing.takenAt),
      updatedAt: new Date(),
    },
    include: photoInclude,
  });

  revalidatePhotoCaches();

  return NextResponse.json({ success: true, photo: serializePhoto(photo) });
}

export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await request.json();
  if (!id || typeof id !== "string") return badRequest("Missing id");

  const deletedIds = await deletePhotos([id]);
  if (deletedIds.length === 0) return badRequest("Not found", 404);

  return NextResponse.json({ success: true });
}
