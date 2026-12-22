"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Stats } from "../sections/stats";
import { WhyPineHills } from "../sections/why";
import { ExploreGrid } from "../explore-grid";
import { BiseBoards } from "../sections/bise-boards";
import { Academics } from "../sections/academics";
import { CareerPathways } from "../sections/career-pathways";
import { StudentToolkit } from "../sections/student-toolkit";
import { FreeResources } from "../sections/free-resources";
import { Scholarships } from "../sections/scholarships";
import { Testimonials } from "../sections/testimonials";
import { PageCta } from "../page-cta";

export function HomePage() {
  return (
    <>
      <PageHero
        meta={PAGES.home}
        stats={[
          { label: "Board Results", value: "98%", sub: "FBISE 2024" },
          { label: "Faculty", value: "100+", sub: "Expert educators" },
          { label: "Labs", value: "25+", sub: "Science & AI" },
        ]}
      />
      <Stats />
      <WhyPineHills />
      <BiseBoards />
      <ExploreGrid />
      <Academics />
      <CareerPathways />
      <StudentToolkit />
      <FreeResources />
      <Scholarships />
      <Testimonials />
      <PageCta
        page="home"
        title="Ready to begin"
        highlight="your story?"
        description="Join a community where every student is known, challenged, and inspired to lead. Admissions for 2025 are open."
        primaryLabel="Apply Now"
        primaryTo="apply"
        ghostLabel="Book a Visit"
        ghostTo="contact"
      />
    </>
  );
}
