"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Facilities } from "../sections/facilities";
import { VirtualTour } from "../sections/virtual-tour";
import { PageCta } from "../page-cta";

export function FacilitiesPage() {
  return (
    <>
      <PageHero meta={PAGES.facilities} />
      <Facilities />
      <VirtualTour />
      <PageCta
        page="facilities"
        title="Walk the campus"
        highlight="from anywhere"
        description="Eight science labs, AI & robotics studios, a digital library, and a sports complex — purpose-built for discovery."
        primaryLabel="Book a Campus Tour"
        primaryTo="contact"
        ghostLabel="View Gallery"
        ghostTo="gallery"
      />
    </>
  );
}
