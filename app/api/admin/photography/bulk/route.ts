import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/app/lib/admin-auth";
import type { PhotoBulkRequest, PhotoBulkResponse, PhotoBulkResult } from "@/app/lib/photo-bulk-types";
import { deletePhotos } from "../photo-deletion";
import { applyBulkUpdate } from "./apply-bulk-update";
import { parseBulkRequest } from "./parse-bulk-request";

export const runtime = "nodejs";
export const maxDuration = 60;

function respond(body: PhotoBulkResponse, status = 200) {
  return NextResponse.json(body, { status });
}

async function readJson(request: NextRequest): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

async function performBulkAction({ photoIds, action }: PhotoBulkRequest): Promise<PhotoBulkResult> {
  if (action.type === "delete") return { photos: [], deletedIds: await deletePhotos(photoIds) };
  return { photos: await applyBulkUpdate(photoIds, action), deletedIds: [] };
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) return respond({ success: false, error: "Unauthorized" }, 401);

  const parsed = parseBulkRequest(await readJson(request));
  if ("error" in parsed) return respond({ success: false, error: parsed.error }, 400);

  try {
    return respond({ success: true, ...(await performBulkAction(parsed.request)) });
  } catch (error) {
    console.error("Bulk photo action failed:", error);
    return respond({ success: false, error: "The change didn't go through. Nothing was saved." }, 500);
  }
}
