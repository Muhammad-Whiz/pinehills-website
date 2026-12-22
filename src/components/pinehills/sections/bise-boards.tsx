"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  ExternalLink,
  Check,
  BadgeCheck,
  Search,
  Download,
  ShieldCheck,
  FileText,
  MapPin,
  Landmark,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Magnetic } from "@/components/pinehills/magnetic";
import { usePageStore } from "@/lib/page-store";

/* ---------- Types & data ---------- */

type Accent = "gold" | "emerald" | "sky" | "rose";

interface AccentStyle {
  text: string;
  badgeBg: string;
  monogramBg: string;
  borderHover: string;
  glowFrom: string;
  dot: string;
  ringSoft: string;
}

const ACCENT_STYLES: Record<Accent, AccentStyle> = {
  gold: {
    text: "text-gold",
    badgeBg: "bg-gold/10 text-gold ring-1 ring-gold/20",
    monogramBg: "bg-gradient-to-br from-gold to-gold-soft text-[oklch(0.18_0.03_264)]",
    borderHover: "hover:border-gold/40",
    glowFrom: "from-gold/15",
    dot: "bg-gold",
    ringSoft: "ring-gold/15",
  },
  emerald: {
    text: "text-emerald-brand",
    badgeBg: "bg-emerald-brand/10 text-emerald-brand ring-1 ring-emerald-brand/20",
    monogramBg: "bg-gradient-to-br from-emerald-brand to-teal-brand text-white",
    borderHover: "hover:border-emerald-brand/40",
    glowFrom: "from-emerald-brand/15",
    dot: "bg-emerald-brand",
    ringSoft: "ring-emerald-brand/15",
  },
  sky: {
    text: "text-sky-brand",
    badgeBg: "bg-sky-brand/10 text-sky-brand ring-1 ring-sky-brand/20",
    monogramBg: "bg-gradient-to-br from-sky-brand to-teal-brand text-white",
    borderHover: "hover:border-sky-brand/40",
    glowFrom: "from-sky-brand/15",
    dot: "bg-sky-brand",
    ringSoft: "ring-sky-brand/15",
  },
  rose: {
    text: "text-rose-brand",
    badgeBg: "bg-rose-brand/10 text-rose-brand ring-1 ring-rose-brand/20",
    monogramBg: "bg-gradient-to-br from-rose-brand to-amber-brand text-white",
    borderHover: "hover:border-rose-brand/40",
    glowFrom: "from-rose-brand/15",
    dot: "bg-rose-brand",
    ringSoft: "ring-rose-brand/15",
  },
};

interface Board {
  short: string;
  fullName: string;
  location: string;
  established: number;
  jurisdiction: string;
  url: string;
  urlLabel: string;
  accent: Accent;
}

const BOARDS: Board[] = [
  {
    short: "FBISE",
    fullName: "Federal Board of Intermediate & Secondary Education",
    location: "Islamabad",
    established: 1975,
    jurisdiction:
      "Federal capital, cantonments nationwide & overseas Pakistani schools",
    url: "https://www.fbise.edu.pk",
    urlLabel: "fbise.edu.pk",
    accent: "gold",
  },
  {
    short: "BISE ATD",
    fullName: "Board of Intermediate & Secondary Education, Abbottabad",
    location: "Abbottabad",
    established: 1990,
    jurisdiction:
      "Haripur, Abbottabad, Mansehra, Battagram & Kohistan districts of KP",
    url: "https://www.biseatd.edu.pk",
    urlLabel: "biseatd.edu.pk",
    accent: "emerald",
  },
  {
    short: "BISE PSR",
    fullName: "Board of Intermediate & Secondary Education, Peshawar",
    location: "Peshawar",
    established: 1961,
    jurisdiction:
      "Peshawar, Charsadda, Chitral & adjacent tribal districts of KP",
    url: "https://www.biseptd.edu.pk",
    urlLabel: "biseptd.edu.pk",
    accent: "sky",
  },
  {
    short: "BISE MDN",
    fullName: "Board of Intermediate & Secondary Education, Mardan",
    location: "Mardan",
    established: 2006,
    jurisdiction: "Mardan, Swabi & Nowshera districts of Khyber Pakhtunkhwa",
    url: "https://www.bisemdn.edu.pk",
    urlLabel: "bisemdn.edu.pk",
    accent: "rose",
  },
];

interface ExamDate {
  months: string;
  exam: string;
  icon: LucideIcon;
}

const EXAM_DATES: ExamDate[] = [
  { months: "Mar — May", exam: "SSC Annual Exams", icon: CalendarDays },
  { months: "May — Jun", exam: "HSSC Annual Exams", icon: GraduationCap },
  { months: "Aug — Sep", exam: "Annual Results", icon: BadgeCheck },
  { months: "Oct — Nov", exam: "Supplementary Exams", icon: FileText },
];

interface QuickAction {
  label: string;
  icon: LucideIcon;
  variant: "primary" | "ghost";
  page: "results" | "downloads";
}

const QUICK_ACTIONS: QuickAction[] = [
  { label: "Search Board Results", icon: Search, variant: "primary", page: "results" },
  { label: "Download Date Sheet", icon: Download, variant: "ghost", page: "downloads" },
  { label: "View Past Papers", icon: FileText, variant: "ghost", page: "downloads" },
  { label: "Board Verification", icon: ShieldCheck, variant: "ghost", page: "results" },
];

const FBISE_POINTS: string[] = [
  "Federal board under the Ministry of Federal Education",
  "Follows the national curriculum (NCC) framework",
  "Results recognised nationwide & by overseas institutions",
  "Preferred by federal government employees' children",
  "English-medium instruction throughout",
];

const BISE_POINTS: string[] = [
  "Provincial board under the Khyber Pakhtunkhwa Government",
  "Follows the KP provincial board curriculum",
  "Results recognised across KP and Pakistani institutions",
  "Preferred by local day-scholars in KP",
  "Both English & Urdu medium streams offered",
];

/* ---------- Animation variants ---------- */

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/* ---------- Component ---------- */

export function BiseBoards() {
  const navigate = usePageStore((s) => s.navigate);

  return (
    <section
      id="bise-boards"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      {/* Ambient background accents */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.5]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            "radial-gradient(70% 100% at 50% 0%, color-mix(in oklch, var(--gold) 18%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <SectionHeading
          eyebrow="Affiliated Boards"
          title="Your official path to"
          highlight="board distinction"
          description="Pine Hills is officially affiliated with the Federal Board (FBISE) and three Khyber Pakhtunkhwa boards — BISE Abbottabad, BISE Peshawar and BISE Mardan — giving every student a recognised, nationally accepted pathway from Grade 6 to FSc."
        />

        {/* Board cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BOARDS.map((board) => {
            const style = ACCENT_STYLES[board.accent];
            return (
              <motion.div
                key={board.short}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`group/b relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:shadow-card-3d-hover ${style.borderHover}`}
              >
                {/* Hover glow */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glowFrom} to-transparent opacity-0 transition-opacity duration-500 group-hover/b:opacity-100`}
                />

                {/* Monogram + Affiliated badge */}
                <div className="relative flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl font-serif-display text-sm font-semibold shadow-md ${style.monogramBg}`}
                    style={{
                      boxShadow:
                        "0 1px 2px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.18)",
                    }}
                  >
                    {board.short}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${style.badgeBg}`}
                  >
                    <BadgeCheck className="h-3 w-3" />
                    Affiliated
                  </span>
                </div>

                {/* Full name */}
                <h3
                  className="mt-5 font-serif-display text-lg leading-tight tracking-tight text-foreground"
                  style={{
                    textShadow:
                      "0 2px 4px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.08)",
                  }}
                >
                  {board.fullName}
                </h3>

                {/* Location */}
                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <MapPin className={`h-3.5 w-3.5 ${style.text}`} />
                  {board.location}
                  <span className="mx-1 h-1 w-1 rounded-full bg-muted-foreground/30" />
                  <span>Est. {board.established}</span>
                </div>

                {/* Jurisdiction */}
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                  {board.jurisdiction}
                </p>

                {/* Spacer pushes link to bottom */}
                <div className="flex-1" />

                {/* Official website link */}
                <a
                  href={board.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/link mt-5 inline-flex items-center justify-between gap-2 rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm font-medium text-foreground transition-all hover:shadow-md ${style.borderHover}`}
                  data-cursor="link"
                >
                  <span className="flex items-center gap-2">
                    <Landmark className={`h-4 w-4 ${style.text}`} />
                    Official Website
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors group-hover/link:text-foreground">
                    {board.urlLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Quick Actions row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            if (action.variant === "primary") {
              return (
                <Magnetic key={action.label} as="div" className="inline-block">
                  <button
                    onClick={() => navigate(action.page)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-soft px-6 py-3 text-sm font-semibold text-[oklch(0.18_0.03_264)] shadow-button-gold transition-transform hover:-translate-y-0.5"
                    data-cursor="link"
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </button>
                </Magnetic>
              );
            }
            return (
              <Magnetic key={action.label} as="div" className="inline-block">
                <button
                  onClick={() => navigate(action.page)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-button transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md"
                  data-cursor="link"
                >
                  <Icon className="h-4 w-4 text-gold" />
                  {action.label}
                </button>
              </Magnetic>
            );
          })}
        </motion.div>

        {/* Important Dates Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card-3d sm:p-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                <CalendarDays className="h-3.5 w-3.5" />
                Annual Exam Calendar
              </div>
              <h3
                className="mt-3 font-serif-display text-2xl tracking-tight text-foreground sm:text-3xl"
                style={{
                  textShadow:
                    "0 2px 4px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.08)",
                }}
              >
                Important board exam dates
              </h3>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Approximate annual schedule followed by all four affiliated
              boards. Final dates are confirmed in each board&apos;s official
              date sheet.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXAM_DATES.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.exam}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group/d relative overflow-hidden rounded-2xl border border-border bg-background/60 p-5 shadow-card-3d transition-all hover:-translate-y-2 hover:border-gold/40 hover:shadow-card-3d-hover"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/15 transition-transform group-hover/d:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Tentative
                    </span>
                  </div>
                  <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {d.months}
                  </div>
                  <div
                    className="mt-1 font-serif-display text-lg tracking-tight text-foreground"
                    style={{
                      textShadow:
                        "0 2px 4px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.08)",
                    }}
                  >
                    {d.exam}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* FBISE vs BISE comparison card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 overflow-hidden rounded-3xl border border-border bg-cream/50 p-6 shadow-card-3d sm:p-10"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                <Landmark className="h-3.5 w-3.5" />
                A Parent&apos;s Quick Guide
              </div>
              <h3
                className="mt-3 font-serif-display text-2xl tracking-tight text-foreground sm:text-3xl lg:text-4xl"
                style={{
                  textShadow:
                    "0 2px 4px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.08)",
                }}
              >
                What&apos;s the difference between{" "}
                <span className="text-gradient-gold italic">FBISE</span> &amp;{" "}
                <span className="text-emerald-brand italic">BISE</span>?
              </h3>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Both pathways lead to recognised Matric and FSc qualifications —
              the choice depends on family background, location and medium
              preference.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* FBISE column */}
            <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-card p-6 shadow-card-3d sm:p-7">
              <div
                className="pointer-events-none absolute inset-0 opacity-0"
                style={{
                  background:
                    "radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--gold) 10%, transparent), transparent 60%)",
                }}
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-gold-soft font-serif-display text-sm font-semibold text-[oklch(0.18_0.03_264)] shadow-gold"
                    style={{
                      boxShadow:
                        "0 1px 2px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.18)",
                    }}
                  >
                    FBISE
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                      Federal Board
                    </div>
                    <div
                      className="font-serif-display text-lg tracking-tight text-foreground"
                      style={{
                        textShadow:
                          "0 2px 4px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.08)",
                      }}
                    >
                      Islamabad · National
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {FBISE_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/20">
                        <Check className="h-3 w-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* BISE column */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-brand/20 bg-card p-6 shadow-card-3d sm:p-7">
              <div
                className="pointer-events-none absolute inset-0 opacity-0"
                style={{
                  background:
                    "radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--emerald-brand) 10%, transparent), transparent 60%)",
                }}
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-brand to-teal-brand font-serif-display text-sm font-semibold text-white shadow-md"
                    style={{
                      boxShadow:
                        "0 1px 2px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.18)",
                    }}
                  >
                    BISE
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-brand">
                      Provincial Boards
                    </div>
                    <div
                      className="font-serif-display text-lg tracking-tight text-foreground"
                      style={{
                        textShadow:
                          "0 2px 4px rgba(11,18,32,0.06), 0 8px 24px -8px rgba(11,18,32,0.08)",
                      }}
                    >
                      Abbottabad · Peshawar · Mardan
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {BISE_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-brand/15 text-emerald-brand ring-1 ring-emerald-brand/20">
                        <Check className="h-3 w-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footnote */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-background/60 p-4 text-xs leading-relaxed text-muted-foreground">
            <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
            <p>
              Both streams culminate in SSC (Matric, Grade 9–10) and HSSC
              (FSc, Grade 11–12) certificates that are accepted by all
              Pakistani universities and recognised abroad. Pine Hills
              registers each student in the board best aligned with their
              long-term goals during the admission process.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
