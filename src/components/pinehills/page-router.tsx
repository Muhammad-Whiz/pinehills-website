"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { usePageStore } from "@/lib/page-store";
import { PAGES, type PageId } from "@/lib/site";
import { HomePage } from "./pages/home";
import { AboutPage } from "./pages/about";
import { AcademicsPage } from "./pages/academics";
import { AdmissionsPage } from "./pages/admissions";
import { CampusPage } from "./pages/campus";
import { FacilitiesPage } from "./pages/facilities";
import { FacultyPage } from "./pages/faculty";
import { ResultsPage } from "./pages/results";
import { NewsPage } from "./pages/news";
import { GalleryPage } from "./pages/gallery";
import { ContactPage } from "./pages/contact";
import { ApplyPage } from "./pages/apply";

const PAGES_COMPONENTS: Record<PageId, () => JSX.Element> = {
  home: HomePage,
  about: AboutPage,
  academics: AcademicsPage,
  admissions: AdmissionsPage,
  campus: CampusPage,
  facilities: FacilitiesPage,
  faculty: FacultyPage,
  results: ResultsPage,
  news: NewsPage,
  gallery: GalleryPage,
  contact: ContactPage,
  apply: ApplyPage,
};

// Legacy anchor links inside existing sections → page navigations
const ANCHOR_MAP: Record<string, PageId> = {
  home: "home",
  top: "home",
  about: "about",
  why: "about",
  academics: "academics",
  admissions: "admissions",
  downloads: "admissions",
  faq: "admissions",
  campus: "campus",
  facilities: "facilities",
  faculty: "faculty",
  results: "results",
  news: "news",
  events: "news",
  gallery: "gallery",
  contact: "contact",
  apply: "apply",
};

export function PageRouter() {
  const page = usePageStore((s) => s.page);
  const nonce = usePageStore((s) => s.nonce);

  // Intercept legacy <a href="#..."> links and route them to pages
  useEffect(() => {
    // Sync the active page from the URL hash on first mount (deep-link support)
    usePageStore.getState().hydrateFromHash();
    // Follow external hash changes (browser back/forward, same-doc nav)
    const onHash = () => usePageStore.getState().syncFromHash();
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const a = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = (a.getAttribute("href") || "").replace("#", "");
      const id = ANCHOR_MAP[hash];
      if (id) {
        e.preventDefault();
        usePageStore.getState().navigate(id);
      }
    }
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page, nonce]);

  const accent = PAGES[page].accent;
  const Page = PAGES_COMPONENTS[page];

  return (
    <motion.div
      key={page}
      data-accent={accent}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <Page />
    </motion.div>
  );
}
