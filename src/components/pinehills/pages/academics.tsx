"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Academics } from "../sections/academics";
import { CareerPathways } from "../sections/career-pathways";
import { StudentToolkit } from "../sections/student-toolkit";
import { FreeResources } from "../sections/free-resources";
import { Faculty } from "../sections/faculty";
import { PageCta } from "../page-cta";

export function AcademicsPage() {
  return (
    <>
      <PageHero meta={PAGES.academics} />
      <Academics />
      <CareerPathways />
      <StudentToolkit />
      <FreeResources />
      <Faculty />
      <PageCta
        page="academics"
        title="A curriculum engineered"
        highlight="for distinction"
        description="FBISE-aligned, MDCAT-ready, and built around the way real students learn. Speak with our academic team today."
        primaryLabel="Apply Now"
        primaryTo="apply"
        ghostLabel="Admissions Info"
        ghostTo="admissions"
      />
    </>
  );
}
