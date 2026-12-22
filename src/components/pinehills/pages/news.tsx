"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { NewsEvents } from "../sections/news-events";
import { PageCta } from "../page-cta";

export function NewsPage() {
  return (
    <>
      <PageHero meta={PAGES.news} />
      <NewsEvents />
      <PageCta
        page="news"
        title="Stay connected to"
        highlight="the Pine Hills pulse"
        description="Admissions, results, events, and achievements — never miss a moment from campus."
        primaryLabel="Apply Now"
        primaryTo="apply"
        ghostLabel="Contact Us"
        ghostTo="contact"
      />
    </>
  );
}
