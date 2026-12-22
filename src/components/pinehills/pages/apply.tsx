"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { ApplyForm } from "../sections/apply-form";
import { Admissions } from "../sections/admissions";
import { PageCta } from "../page-cta";

export function ApplyPage() {
  return (
    <>
      <PageHero meta={PAGES.apply} />
      <ApplyForm />
      <Admissions />
      <PageCta
        page="apply"
        title="Prefer to talk"
        highlight="to a person?"
        description="Our admissions team is ready to guide you through every step — call us or schedule a campus visit today."
        primaryLabel="Book a Visit"
        primaryTo="contact"
        ghostLabel="Admissions Info"
        ghostTo="admissions"
      />
    </>
  );
}
