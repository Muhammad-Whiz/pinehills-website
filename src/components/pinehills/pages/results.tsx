"use client";

import { PageHero } from "../page-hero";
import { PAGES } from "@/lib/site";
import { BoardResults } from "../sections/board-results";
import { BiseBoards } from "../sections/bise-boards";
import { Achievements } from "../sections/achievements";
import { PageCta } from "../page-cta";

export function ResultsPage() {
  return (
    <>
      <PageHero meta={PAGES.results} />
      <BoardResults />
      <BiseBoards />
      <Achievements />
      <PageCta
        page="results"
        title="A legacy of"
        highlight="distinction"
        description="From board position holders to Olympiad medallists — see what Pine Hills students achieve, and imagine what yours could too."
        primaryLabel="Begin Your Journey"
        primaryTo="apply"
        ghostLabel="Explore Academics"
        ghostTo="academics"
      />
    </>
  );
}
