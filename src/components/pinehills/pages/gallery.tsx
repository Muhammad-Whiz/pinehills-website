"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Gallery } from "../sections/gallery";
import { PageCta } from "../page-cta";

export function GalleryPage() {
  return (
    <>
      <PageHero meta={PAGES.gallery} />
      <Gallery />
      <PageCta
        page="gallery"
        title="See it all"
        highlight="in person"
        description="Moments on campus — colour, character, and community. Book a visit and add your own chapter."
        primaryLabel="Book a Campus Tour"
        primaryTo="contact"
        ghostLabel="Explore Campus Life"
        ghostTo="campus"
      />
    </>
  );
}
