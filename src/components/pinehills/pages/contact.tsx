"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { ContactSection } from "../sections/contact-section";
import { FAQs } from "../sections/faqs";

export function ContactPage() {
  return (
    <>
      <PageHero meta={PAGES.contact} />
      <ContactSection />
      <FAQs />
    </>
  );
}
