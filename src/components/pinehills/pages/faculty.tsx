"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Faculty } from "../sections/faculty";
import { Testimonials } from "../sections/testimonials";
import { PageCta } from "../page-cta";

export function FacultyPage() {
  return (
    <>
      <PageHero meta={PAGES.faculty} />
      <Faculty />
      <Testimonials />
      <PageCta
        page="faculty"
        title="Mentors who make"
        highlight="the difference"
        description="PhDs, MPhils, and subject masters dedicated to every learner. Meet the people behind Pine Hills."
        primaryLabel="Apply Now"
        primaryTo="apply"
        ghostLabel="Explore Academics"
        ghostTo="academics"
      />
    </>
  );
}
