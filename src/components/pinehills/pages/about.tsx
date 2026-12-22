"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Stats } from "../sections/stats";
import { WhyPineHills } from "../sections/why";
import { Achievements } from "../sections/achievements";
import { Testimonials } from "../sections/testimonials";
import { PageCta } from "../page-cta";

export function AboutPage() {
  return (
    <>
      <PageHero meta={PAGES.about} />
      <WhyPineHills />
      <Stats />
      <Achievements />
      <Testimonials />
      <PageCta
        page="about"
        title="Discover a campus"
        highlight="built for brilliance"
        description="Walk our halls, meet our mentors, and feel the energy of a community dedicated to excellence."
        primaryLabel="Explore Campus Life"
        primaryTo="campus"
        ghostLabel="Meet our Faculty"
        ghostTo="faculty"
      />
    </>
  );
}
