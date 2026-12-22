"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { Admissions } from "../sections/admissions";
import { Scholarships } from "../sections/scholarships";
import { Downloads } from "../sections/downloads";
import { FAQs } from "../sections/faqs";
import { PageCta } from "../page-cta";

export function AdmissionsPage() {
  return (
    <>
      <PageHero meta={PAGES.admissions} />
      <Admissions />
      <Scholarships />
      <Downloads />
      <FAQs />
      <PageCta
        page="admissions"
        title="Take the first step"
        highlight="today"
        description="A guided, four-step process — from enquiry to enrolment. Our admissions team is ready to help."
        primaryLabel="Apply Online"
        primaryTo="apply"
        ghostLabel="Book a Visit"
        ghostTo="contact"
      />
    </>
  );
}
