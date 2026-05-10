import type { Metadata } from "next";
import GalleryPageContent from "./GalleryPageContent";

export const metadata: Metadata = {
  title: "Gallery | Good Spoon - Restaurant Photos & Ambiance",
  description:
    "Explore the stunning interiors, gourmet food presentations, and vibrant ambiance of Good Spoon restaurant in Ranchi.",
};

export default function GalleryPage() {
  return <GalleryPageContent />;
}
