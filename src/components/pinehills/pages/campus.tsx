"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { CampusLife } from "../sections/campus-life";
import { Gallery } from "../sections/gallery";
import { PageCta } from "../page-cta";

export function CampusPage() {
  return (
    <>
      <PageHero meta={PAGES.campus} />
      <CampusLife />
      <Gallery />
      <PageCta
        page="campus"
        title="Come experience"
        highlight="campus life"
        description="Sports galas, science fairs, debates, and friendships that last a lifetime. Schedule a visit and feel it for yourself."
        primaryLabel="Book a Campus Tour"
        primaryTo="contact"
        ghostLabel="View Facilities"
        ghostTo="facilities"
      />
    </>
  );
}
