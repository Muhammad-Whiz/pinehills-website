"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { usePageStore } from "@/lib/page-store";
import {
  PAGES,
  PRIMARY_NAV,
  accentHex,
  type PageId,
  type Accent,
} from "@/lib/site";

type MegaColumn = {
  title: string;
  links: { label: string; to: PageId }[];
};
type MegaDef = {
  columns: MegaColumn[];
  feature: { title: string; desc: string; image: string; to: PageId };
};

const MEGA: Partial<Record<PageId, MegaDef>> = {
  about: {
    columns: [
      {
        title: "Our Story",
        links: [
          { label: "History & Mission", to: "about" },
          { label: "Vision & Values", to: "about" },
          { label: "Why Pine Hills", to: "about" },
          { label: "Achievements", to: "results" },
        ],
      },
      {
        title: "Leadership",
        links: [
          { label: "Our Faculty", to: "faculty" },
          { label: "Campus Life", to: "campus" },
          { label: "Facilities", to: "facilities" },
          { label: "Gallery", to: "gallery" },
        ],
      },
    ],
    feature: {
      title: "A campus designed for brilliance",
      desc: "Set against the mountains of Abbottabad.",
      image: "/gen/hero-poster.png",
      to: "campus",
    },
  },
  academics: {
    columns: [
      {
        title: "Middle School",
        links: [
          { label: "Grade 6–8", to: "academics" },
          { label: "Grade 9", to: "academics" },
          { label: "Matric", to: "academics" },
        ],
      },
      {
        title: "College",
        links: [
          { label: "FSc Pre-Medical", to: "academics" },
          { label: "FSc Pre-Engineering", to: "academics" },
          { label: "Computer Science", to: "academics" },
        ],
      },
      {
        title: "Explore",
        links: [
          { label: "Faculty", to: "faculty" },
          { label: "Facilities", to: "facilities" },
          { label: "Board Results", to: "results" },
        ],
      },
    ],
    feature: {
      title: "From Grade 6 to FSc",
      desc: "A continuum of academic excellence.",
      image: "/gen/library.png",
      to: "academics",
    },
  },
  admissions: {
    columns: [
      {
        title: "Process",
        links: [
          { label: "Admission Process", to: "admissions" },
          { label: "Entry Test", to: "admissions" },
          { label: "Apply Online", to: "apply" },
        ],
      },
      {
        title: "Information",
        links: [
          { label: "Fee Structure", to: "admissions" },
          { label: "Scholarships", to: "admissions" },
          { label: "Schedule a Visit", to: "contact" },
          { label: "Downloads", to: "admissions" },
        ],
      },
    ],
    feature: {
      title: "Begin your application",
      desc: "A guided, four-step journey.",
      image: "/gen/graduation.png",
      to: "apply",
    },
  },
};

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-9 w-9" />;
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex h-9 w-9 items-center justify-center rounded-full text-foreground/70 transition hover:bg-foreground/10 hover:text-foreground"
      aria-label="Toggle theme"
      data-cursor="link"
    >
      <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<PageId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const page = usePageStore((s) => s.page);
  const navigate = usePageStore((s) => s.navigate);
  const accent = accentHex(PAGES[page].accent);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 30);
    if (v > 30) setOpenMega(null);
  });

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[120] flex justify-center px-3 pt-3 sm:px-5 sm:pt-4"
        onMouseLeave={() => setOpenMega(null)}
      >
        <div
          className={cn(
            "flex w-full max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-5",
            // ALWAYS readable: strong frosted background, never transparent
            "glass-nav",
            scrolled ? "h-14 sm:h-16" : "h-16 sm:h-[72px]"
          )}
        >
          {/* Logo */}
          <button
            onClick={() => navigate("home")}
            className="group flex items-center gap-2.5"
            onMouseEnter={() => setOpenMega(null)}
            data-cursor="link"
            aria-label="Pine Hills home"
          >
            <motion.div
              animate={{ scale: scrolled ? 0.82 : 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-9 w-9 sm:h-10 sm:w-10"
            >
              <Image
                src="/pinehills-logo.png"
                alt="Pine Hills"
                fill
                sizes="40px"
                className="object-contain drop-shadow-sm"
                priority
              />
            </motion.div>
            <div className="leading-none">
              <div className="font-serif-display text-[17px] font-medium tracking-wide text-foreground text-shadow-soft sm:text-[19px]">
                Pine <span className="text-gradient-gold">Hills</span>
              </div>
              <div className="hidden text-[8.5px] font-semibold uppercase tracking-[0.32em] text-muted-foreground sm:block">
                Abbottabad
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const meta = PAGES[item.id];
              const active = page === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenMega(item.mega ? item.id : null)}
                >
                  <button
                    onClick={() => navigate(item.id)}
                    data-cursor="link"
                    className={cn(
                      "group relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors",
                      active
                        ? "text-foreground"
                        : "text-foreground/80 hover:text-foreground"
                    )}
                  >
                    {meta.navLabel}
                    {item.mega && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-300",
                          openMega === item.id && "rotate-180"
                        )}
                      />
                    )}
                    <span
                      className="absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 transition-all duration-300"
                      style={{
                        background: active ? accent : undefined,
                        width: active ? 22 : 0,
                        boxShadow: active ? `0 0 8px ${accent}` : undefined,
                      }}
                    />
                    {!active && (
                      <span className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-foreground/30 transition-all duration-300 group-hover:w-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => navigate("apply")}
              data-cursor="link"
              className="group relative hidden items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-br from-gold to-gold-soft px-5 py-2.5 text-[13px] font-bold text-[oklch(0.18_0.03_264)] shadow-button-gold transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
              <span className="relative inline-flex items-center gap-1.5">
                Apply Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            {/* Mobile trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full text-foreground lg:hidden"
                  aria-label="Open menu"
                  data-cursor="link"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88vw] border-l-gold/20 bg-background/95 p-0"
              >
                <MobileNav
                  page={page}
                  accent={accent}
                  onClose={() => setMobileOpen(false)}
                  navigate={(p) => {
                    navigate(p);
                    setMobileOpen(false);
                  }}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mega panel */}
        <AnimatePresence>
          {openMega && MEGA[openMega] && (
            <motion.div
              key={openMega}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto absolute left-1/2 top-[calc(100%+6px)] w-[min(94vw,940px)] -translate-x-1/2"
            >
              <MegaPanel
                accent={accentHex(PAGES[openMega].accent)}
                def={MEGA[openMega]!}
                navigate={(p) => {
                  navigate(p);
                  setOpenMega(null);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

function MegaPanel({
  def,
  accent,
  navigate,
}: {
  def: MegaDef;
  accent: string;
  navigate: (p: PageId) => void;
}) {
  return (
    <div className="glass-strong overflow-hidden rounded-3xl shadow-float">
      <div className="grid grid-cols-1 gap-6 p-7 sm:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
          {def.columns.map((col) => (
            <div key={col.title}>
              <div
                className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: accent }}
              >
                {col.title}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => navigate(link.to)}
                      className="group/link flex items-center gap-1.5 text-sm text-foreground/75 transition-colors hover:text-foreground"
                      data-cursor="link"
                    >
                      <span
                        className="h-1 w-1 rounded-full transition-all group-hover/link:w-2.5"
                        style={{ background: `${accent}80` }}
                      />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <button
          onClick={() => navigate(def.feature.to)}
          className="group/feat relative overflow-hidden rounded-2xl text-left"
          data-cursor="media"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <img
              src={def.feature.image}
              alt={def.feature.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover/feat:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <div
                className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: accent }}
              >
                Featured
              </div>
              <div className="mt-1 font-serif-display text-lg text-ivory">
                {def.feature.title}
              </div>
              <div className="mt-0.5 text-xs text-ivory/70">{def.feature.desc}</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

function MobileNav({
  page,
  accent,
  onClose,
  navigate,
}: {
  page: PageId;
  accent: string;
  onClose: () => void;
  navigate: (p: PageId) => void;
}) {
  const items: { id: PageId; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "academics", label: "Academics" },
    { id: "admissions", label: "Admissions" },
    { id: "campus", label: "Campus Life" },
    { id: "facilities", label: "Facilities" },
    { id: "faculty", label: "Faculty" },
    { id: "results", label: "Results" },
    { id: "news", label: "News & Events" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border/60 p-5">
        <div className="flex items-center gap-2.5">
          <div className="relative h-9 w-9">
            <Image
              src="/pinehills-logo.png"
              alt="Pine Hills"
              fill
              className="object-contain"
            />
          </div>
          <span className="font-serif-display text-lg">Pine Hills</span>
        </div>
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/5"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        <nav className="flex flex-col gap-1">
          {items.map((item, i) => {
            const active = page === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 + i * 0.03 }}
              >
                <button
                  onClick={() => navigate(item.id)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors"
                  style={
                    active
                      ? { background: `${accent}1a`, color: "var(--foreground)" }
                      : { color: "color-mix(in oklch, var(--foreground) 80%, transparent)" }
                  }
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4" style={{ color: active ? accent : undefined }} />
                </button>
              </motion.div>
            );
          })}
        </nav>
      </div>
      <div className="border-t border-border/60 p-5">
        <Button
          onClick={() => navigate("apply")}
          className="w-full bg-gradient-to-br from-gold to-gold-soft text-[oklch(0.18_0.03_264)] hover:opacity-90"
        >
          Apply Now <ArrowUpRight className="ml-1.5 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
