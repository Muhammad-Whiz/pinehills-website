"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Youtube,
  BookOpen,
  Code2,
  Languages,
  GraduationCap,
  FlaskConical,
  FileText,
  Brain,
  Globe2,
  ArrowUpRight,
  Sparkles,
  Library,
  BookMarked,
  Stethoscope,
  ClipboardCheck,
  Terminal,
  PlayCircle,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Magnetic } from "@/components/pinehills/magnetic";
import { usePageStore } from "@/lib/page-store";

/* ============================================================
   Types
   ============================================================ */
type CategoryId =
  | "all"
  | "video"
  | "practice"
  | "papers"
  | "coding"
  | "languages"
  | "mdcat"
  | "books";

type AccentColor =
  | "gold"
  | "emerald"
  | "teal"
  | "amber"
  | "rose"
  | "violet"
  | "sky";

interface Category {
  id: CategoryId;
  label: string;
  accent: AccentColor;
}

interface Resource {
  name: string;
  description: string;
  url: string;
  category: Exclude<CategoryId, "all">;
  icon: LucideIcon;
}

/* ============================================================
   Categories + filter chips
   ============================================================ */
const CATEGORIES: Category[] = [
  { id: "all", label: "All", accent: "gold" },
  { id: "video", label: "Video Lessons", accent: "rose" },
  { id: "practice", label: "Practice & Quizzes", accent: "amber" },
  { id: "papers", label: "Past Papers", accent: "sky" },
  { id: "coding", label: "Coding & Tech", accent: "emerald" },
  { id: "languages", label: "Languages", accent: "violet" },
  { id: "mdcat", label: "MDCAT/ECAT Prep", accent: "teal" },
  { id: "books", label: "Reference Books", accent: "gold" },
];

/* ============================================================
   Resources — 26 real, credible FREE learning platforms
   ============================================================ */
const RESOURCES: Resource[] = [
  /* ---- Video Lessons ---- */
  {
    name: "Khan Academy",
    description:
      "Free world-class video lessons in math, science, and economics — used by millions of students globally.",
    url: "https://www.khanacademy.org",
    category: "video",
    icon: GraduationCap,
  },
  {
    name: "Sabaq.pk",
    description:
      "Pakistani video lessons in Urdu for Matric & FSc, by the Maugli Foundation. Aligned to national curriculum.",
    url: "https://www.sabaq.pk",
    category: "video",
    icon: PlayCircle,
  },
  {
    name: "Maktab.pk",
    description:
      "Free Pakistani video lectures for FSc and Matric — chapter-wise, taught by subject specialists.",
    url: "https://www.maktab.pk",
    category: "video",
    icon: Youtube,
  },
  {
    name: "CrashCourse",
    description:
      "Engaging science and humanities series on YouTube — biology, chemistry, history, and more.",
    url: "https://www.youtube.com/user/crashcourse",
    category: "video",
    icon: Youtube,
  },
  {
    name: "BBC Bitesize",
    description:
      "Free UK curriculum revision bites — excellent for English-medium students in Pakistan.",
    url: "https://www.bbc.co.uk/bitesize",
    category: "video",
    icon: BookOpen,
  },

  /* ---- Practice & Quizzes ---- */
  {
    name: "Khan Academy Practice",
    description:
      "Adaptive practice with mastery goals and instant feedback — tracks every skill you learn.",
    url: "https://www.khanacademy.org",
    category: "practice",
    icon: Brain,
  },
  {
    name: "Quizlet",
    description:
      "Free flashcards and study games for any subject. Build your own sets or use millions shared by others.",
    url: "https://quizlet.com",
    category: "practice",
    icon: Lightbulb,
  },
  {
    name: "BBC Learning English",
    description:
      "Free English improvement — grammar, vocabulary, pronunciation, and everyday conversation.",
    url: "https://www.bbc.co.uk/learningenglish",
    category: "practice",
    icon: Languages,
  },

  /* ---- Past Papers ---- */
  {
    name: "FBISE Past Papers",
    description:
      "Official Federal Board past papers, syllabi, and model papers — straight from the source.",
    url: "https://www.fbise.edu.pk",
    category: "papers",
    icon: FileText,
  },
  {
    name: "BISE Abbottabad Papers",
    description:
      "Official Abbottabad Board past papers, date sheets, and results — for Matric and FSc.",
    url: "https://www.biseatd.edu.pk",
    category: "papers",
    icon: FileText,
  },
  {
    name: "Ilmkidunya Past Papers",
    description:
      "Wide collection of board past papers for all Pakistani classes — searchable by board and grade.",
    url: "https://www.ilmkidunya.com/pastpapers",
    category: "papers",
    icon: FileText,
  },
  {
    name: "Studypool",
    description:
      "Free study resources, notes, and homework help shared by a global student community.",
    url: "https://www.studypool.com",
    category: "papers",
    icon: ClipboardCheck,
  },

  /* ---- Reference Books ---- */
  {
    name: "NCERT Books",
    description:
      "Free digital textbooks from India's NCERT — outstanding for FSc concept clarity in physics, chem, and bio.",
    url: "https://ncert.nic.in",
    category: "books",
    icon: BookOpen,
  },
  {
    name: "OpenStax",
    description:
      "Free peer-reviewed college-level textbooks in math, physics, chemistry, and biology — Rice University.",
    url: "https://openstax.org",
    category: "books",
    icon: BookMarked,
  },
  {
    name: "LibreTexts",
    description:
      "Free open-access textbook library spanning sciences, engineering, and the humanities.",
    url: "https://libretexts.org",
    category: "books",
    icon: Library,
  },

  /* ---- Coding & Tech ---- */
  {
    name: "FreeCodeCamp",
    description:
      "Free coding bootcamp with real certifications — web dev, data science, Python, JavaScript and more.",
    url: "https://www.freecodecamp.org",
    category: "coding",
    icon: Code2,
  },
  {
    name: "CS50 (Harvard)",
    description:
      "Free intro computer science course from Harvard — lectures, problem sets, and a real certificate.",
    url: "https://cs50.harvard.edu",
    category: "coding",
    icon: Terminal,
  },
  {
    name: "MIT OpenCourseWare",
    description:
      "Free MIT course materials across all subjects — lecture notes, exams, and video lectures.",
    url: "https://ocw.mit.edu",
    category: "coding",
    icon: GraduationCap,
  },
  {
    name: "W3Schools",
    description:
      "Free web development tutorials, references, and interactive exercises — HTML, CSS, JS, SQL, and more.",
    url: "https://www.w3schools.com",
    category: "coding",
    icon: Code2,
  },
  {
    name: "Codecademy Free Tier",
    description:
      "Interactive coding lessons in 14+ programming languages — practice right in the browser.",
    url: "https://www.codecademy.com",
    category: "coding",
    icon: Code2,
  },

  /* ---- Languages ---- */
  {
    name: "Duolingo",
    description:
      "Free language learning — English, French, German, Arabic, and 40+ other languages, gamified.",
    url: "https://www.duolingo.com",
    category: "languages",
    icon: Languages,
  },
  {
    name: "BBC Languages",
    description:
      "Free language courses and audio for beginners — phrase guides, podcasts, and culture notes.",
    url: "https://www.bbc.co.uk/languages",
    category: "languages",
    icon: Globe2,
  },

  /* ---- MDCAT / ECAT Prep ---- */
  {
    name: "StepByMdcat",
    description:
      "Free MDCAT preparation resources, notes, and topic-wise tests for Pakistani medical aspirants.",
    url: "https://stepbymdcat.com",
    category: "mdcat",
    icon: FlaskConical,
  },
  {
    name: "TopStudyWorld",
    description:
      "Free Pakistani study notes, past papers, and MDCAT prep material — covering all boards.",
    url: "https://topstudyworld.com",
    category: "mdcat",
    icon: GraduationCap,
  },
  {
    name: "Anees Hussain Tests",
    description:
      "Free mock tests for MDCAT/ECAT aspirants — a trusted name in Pakistani test prep.",
    url: "https://www.aneeshussain.com",
    category: "mdcat",
    icon: ClipboardCheck,
  },
  {
    name: "PreMed.PK",
    description:
      "Free MDCAT practice with topic-wise questions and explanations (limited free tier).",
    url: "https://premed.pk",
    category: "mdcat",
    icon: Stethoscope,
  },
];

/* ============================================================
   Per-accent style maps (kept consistent with brand tokens)
   ============================================================ */
interface AccentStyle {
  /** gradient bg for the icon monogram */
  iconBg: string;
  /** text color for the icon */
  iconText: string;
  /** ring color around the icon */
  iconRing: string;
  /** radial glow color (rgba/hex oklch fragment) for hover */
  glow: string;
  /** category pill styles */
  pill: string;
  /** chip active pill background (gradient + ring) */
  chipBg: string;
  chipRing: string;
}

const ACCENT_STYLES: Record<AccentColor, AccentStyle> = {
  gold: {
    iconBg: "from-gold/15 to-gold/5",
    iconText: "text-gold",
    iconRing: "ring-gold/30",
    glow: "oklch(0.74 0.135 83 / 0.18)",
    pill: "bg-gold/10 text-gold ring-gold/20",
    chipBg: "from-gold/15 to-gold/5",
    chipRing: "ring-gold/30",
  },
  emerald: {
    iconBg: "from-emerald-brand/15 to-emerald-brand/5",
    iconText: "text-emerald-brand",
    iconRing: "ring-emerald-brand/30",
    glow: "oklch(0.58 0.13 162 / 0.18)",
    pill: "bg-emerald-brand/10 text-emerald-brand ring-emerald-brand/20",
    chipBg: "from-emerald-brand/15 to-emerald-brand/5",
    chipRing: "ring-emerald-brand/30",
  },
  teal: {
    iconBg: "from-teal-brand/15 to-teal-brand/5",
    iconText: "text-teal-brand",
    iconRing: "ring-teal-brand/30",
    glow: "oklch(0.6 0.11 195 / 0.18)",
    pill: "bg-teal-brand/10 text-teal-brand ring-teal-brand/20",
    chipBg: "from-teal-brand/15 to-teal-brand/5",
    chipRing: "ring-teal-brand/30",
  },
  amber: {
    iconBg: "from-amber-brand/15 to-amber-brand/5",
    iconText: "text-amber-brand",
    iconRing: "ring-amber-brand/30",
    glow: "oklch(0.7 0.15 65 / 0.18)",
    pill: "bg-amber-brand/10 text-amber-brand ring-amber-brand/20",
    chipBg: "from-amber-brand/15 to-amber-brand/5",
    chipRing: "ring-amber-brand/30",
  },
  rose: {
    iconBg: "from-rose-brand/15 to-rose-brand/5",
    iconText: "text-rose-brand",
    iconRing: "ring-rose-brand/30",
    glow: "oklch(0.62 0.19 15 / 0.18)",
    pill: "bg-rose-brand/10 text-rose-brand ring-rose-brand/20",
    chipBg: "from-rose-brand/15 to-rose-brand/5",
    chipRing: "ring-rose-brand/30",
  },
  violet: {
    iconBg: "from-violet-brand/15 to-violet-brand/5",
    iconText: "text-violet-brand",
    iconRing: "ring-violet-brand/30",
    glow: "oklch(0.55 0.2 300 / 0.18)",
    pill: "bg-violet-brand/10 text-violet-brand ring-violet-brand/20",
    chipBg: "from-violet-brand/15 to-violet-brand/5",
    chipRing: "ring-violet-brand/30",
  },
  sky: {
    iconBg: "from-sky-brand/15 to-sky-brand/5",
    iconText: "text-sky-brand",
    iconRing: "ring-sky-brand/30",
    glow: "oklch(0.6 0.15 220 / 0.18)",
    pill: "bg-sky-brand/10 text-sky-brand ring-sky-brand/20",
    chipBg: "from-sky-brand/15 to-sky-brand/5",
    chipRing: "ring-sky-brand/30",
  },
};

function accentFor(category: Exclude<CategoryId, "all">): AccentColor {
  const cat = CATEGORIES.find((c) => c.id === category);
  return cat?.accent ?? "gold";
}

/** Human-readable category tag for the card footer pill */
function categoryLabel(category: Exclude<CategoryId, "all">): string {
  switch (category) {
    case "video":
      return "Video";
    case "practice":
      return "Practice";
    case "papers":
      return "Past Papers";
    case "coding":
      return "Coding";
    case "languages":
      return "Languages";
    case "mdcat":
      return "MDCAT / ECAT";
    case "books":
      return "Reference";
  }
}

/* ============================================================
   Section
   ============================================================ */
export function FreeResources() {
  const [active, setActive] = useState<CategoryId>("all");
  const navigate = usePageStore((s) => s.navigate);

  const filtered =
    active === "all"
      ? RESOURCES
      : RESOURCES.filter((r) => r.category === active);

  return (
    <section
      id="resources"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      {/* soft top radial glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.10) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Free Learning Marketplace"
          title="Powerful tools,"
          highlight="zero cost"
          description="A curated marketplace of free, world-class learning platforms and tools we recommend to every Pine Hills student. Learn smarter, study better, dream bigger."
        />

        {/* ===== Filter chips ===== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATEGORIES.map((cat) => {
            const isActive = active === cat.id;
            const accent = ACCENT_STYLES[cat.accent];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                aria-pressed={isActive}
                data-cursor="link"
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="resource-chip-active"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${accent.chipBg} shadow-sm ring-1 ${accent.chipRing}`}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {cat.label}
                </span>
                {isActive && (
                  <span
                    className={`relative z-10 inline-flex h-1.5 w-1.5 rounded-full ${accent.iconText}`}
                    style={{ backgroundColor: "currentColor" }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* ===== Resource grid ===== */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((r, i) => {
              const accent = ACCENT_STYLES[accentFor(r.category)];
              const Icon = r.icon;
              return (
                <motion.article
                  key={`${r.name}-${r.url}`}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card-3d-hover"
                >
                  {/* hover radial glow */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(80% 60% at 0% 0%, ${accent.glow}, transparent 60%)`,
                    }}
                  />

                  {/* Top row: icon + free badge */}
                  <div className="relative flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent.iconBg} ${accent.iconText} shadow-sm ring-1 ${accent.iconRing} transition-transform duration-500 group-hover:rotate-6`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-brand/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-brand shadow-sm ring-1 ring-emerald-brand/25">
                      <Sparkles className="h-3 w-3" />
                      Free
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="relative mt-5 font-serif-display text-xl tracking-tight text-foreground text-shadow-sm">
                    {r.name}
                  </h3>

                  {/* Description */}
                  <p className="relative mt-2 flex-1 text-sm font-medium leading-relaxed text-muted-foreground">
                    {r.description}
                  </p>

                  {/* Footer: category pill + Visit link */}
                  <div className="relative mt-5 flex items-center justify-between gap-3 pt-1">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ring-1 ${accent.pill}`}
                    >
                      {categoryLabel(r.category)}
                    </span>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="group/link inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-gold"
                    >
                      Visit
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* ===== Bottom CTA band ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-gold/10 via-cream to-emerald-brand/5 p-8 shadow-card-3d sm:p-12"
        >
          {/* decorative blurred blobs */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-emerald-brand/15 blur-3xl" />

          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3
                className="font-serif-display text-3xl leading-tight tracking-tight text-foreground text-shadow-md sm:text-4xl"
              >
                More resources, curated weekly
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Our faculty handpicks the best free learning tools. Save hours
                of searching — start with these.
              </p>
            </div>

            <Magnetic className="inline-flex">
              <button
                type="button"
                onClick={() => navigate("contact")}
                data-cursor="link"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-button transition-all hover:-translate-y-0.5 hover:shadow-card-3d-hover"
              >
                <Sparkles className="h-4 w-4 text-gold" />
                Request a Resource
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
