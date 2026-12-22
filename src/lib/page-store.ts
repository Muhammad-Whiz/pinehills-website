"use client";

import { create } from "zustand";
import type { PageId } from "./site";
import { PAGES } from "./site";

type PageState = {
  page: PageId;
  // direction for transition animation
  direction: 1 | -1;
  // transition nonce so the same page can re-trigger if needed
  nonce: number;
  hydrated: boolean;
  navigate: (to: PageId) => void;
  hydrateFromHash: () => void;
  syncFromHash: () => void;
};

const ORDER: PageId[] = [
  "home",
  "about",
  "academics",
  "admissions",
  "campus",
  "facilities",
  "faculty",
  "results",
  "news",
  "gallery",
  "contact",
  "apply",
];

function isValidPage(p: string | null): p is PageId {
  return !!p && p in PAGES;
}

// Always start at "home" on both server and client to avoid hydration mismatch.
// Hash is read AFTER mount via hydrateFromHash().
export const usePageStore = create<PageState>((set, get) => ({
  page: "home",
  direction: 1,
  nonce: 0,
  hydrated: false,
  navigate: (to) => {
    const cur = get().page;
    if (cur === to) {
      scrollTop();
      return;
    }
    const direction =
      ORDER.indexOf(to) >= ORDER.indexOf(cur) ? 1 : -1;
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${to}`);
    }
    set({ page: to, direction, nonce: get().nonce + 1 });
    scrollTop();
  },
  hydrateFromHash: () => {
    if (typeof window === "undefined") return;
    if (get().hydrated) return;
    const hash = window.location.hash.replace(/^#/, "");
    if (isValidPage(hash) && hash !== get().page) {
      const direction =
        ORDER.indexOf(hash) >= ORDER.indexOf(get().page) ? 1 : -1;
      set({ page: hash, direction, nonce: get().nonce + 1, hydrated: true });
    } else {
      set({ hydrated: true });
    }
    scrollTop();
  },
  // Sync page from URL hash on external hash changes (browser back/forward,
  // manual edits, same-document navigations). Does NOT touch history (avoids loops).
  syncFromHash: () => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (isValidPage(hash) && hash !== get().page) {
      const direction =
        ORDER.indexOf(hash) >= ORDER.indexOf(get().page) ? 1 : -1;
      set({ page: hash, direction, nonce: get().nonce + 1 });
      scrollTop();
    }
  },
}));

function scrollTop() {
  if (typeof window === "undefined") return;
  try {
    window.scrollTo({ top: 0, behavior: "auto" });
  } catch {
    window.scrollTo(0, 0);
  }
}
