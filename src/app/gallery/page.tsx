import type { Metadata } from "next";
import { gallery, site } from "@/data/site";
import { PageHero } from "@/components/SectionHeading";
import { GalleryLightbox } from "@/components/carousel/GalleryLightbox";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos of the rooms and facilities at ${site.name}.`,
};

export default function GalleryPage() {
  return (
    <PageTransition>
      <PageHero title="Gallery" text={`Take a look around ${site.name}. Tap any photo to view it full screen.`} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <GalleryLightbox items={gallery} />
      </section>
    </PageTransition>
  );
}
