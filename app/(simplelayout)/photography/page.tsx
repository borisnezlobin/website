import { Metadata } from "next";
import { getPhotoFeed } from "@/app/lib/db-caches";
import getMetadata from "@/app/lib/metadata";
import { photoHostUrl } from "@/app/lib/photo-host";
import GalleryWrapper from "./gallery-wrapper";

export const metadata: Metadata = {
  ...getMetadata({
    title: "Photography",
    subtitle: "Artistic and commercial photography.",
    description: "My photography portfolio, including artistic and commercial work I'm proud of. Available for hire.",
  }),
  alternates: { canonical: photoHostUrl() },
};

export default async function PhotographyPage() {
  const feed = await getPhotoFeed();
  const serialized = JSON.parse(JSON.stringify(feed));
  return <GalleryWrapper feed={serialized} />;
}
