"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";

type Stage = "Middle School" | "Senior School" | "College";

interface Program {
  name: string;
  stage: Stage;
  desc: string;
  highlights: string[];
  image: string;
}

const PROGRAMS: Program[] = [
  {
    name: "Grade 6",
    stage: "Middle School",
    desc: "The foundation year. A joyful, structured bridge from primary into formal scholarship — building literacy, numeracy, and curiosity.",
    highlights: [
      "Core: English, Urdu, Maths, Science, Islamiat",
      "Weekly hands-on discovery labs",
      "Reading & library habit formation",
      "Digital literacy foundations",
    ],
    image: "/gen/library.png",
  },
  {
    name: "Grade 7",
    stage: "Middle School",
    desc: "Concepts deepen. Students begin to question, hypothesise, and connect ideas across disciplines with growing independence.",
    highlights: [
      "Inquiry-based science & mathematics",
      "Introduction to Pakistan Studies",
      "Public speaking & debate club",
      "Sports and arts specialization",
    ],
    image: "/gen/library.png",
  },
  {
    name: "Grade 8",
    stage: "Middle School",
    desc: "The consolidation year. Strong academic habits are locked in and students choose enrichment tracks aligned with their strengths.",
    highlights: [
      "Pre-Matric curriculum baseline set",
      "Robotics & coding introduction",
      "Career & subject counselling",
      "Leadership and community service",
    ],
    image: "/gen/science-lab.png",
  },
  {
    name: "Grade 9",
    stage: "Senior School",
    desc: "Matric preparation begins in earnest. Subject groups are chosen, the board syllabus is introduced, and assessment rigour steps up.",
    highlights: [
      "Science / Computer / Humanities groups",
      "FBISE & BISE syllabus alignment",
      "Monthly board-pattern assessments",
      "Personalised academic mentoring",
    ],
    image: "/gen/science-lab.png",
  },
  {
    name: "Matric",
    stage: "Senior School",
    desc: "The board examination year. Intensive revision, past-paper practice, and a calm, confident march toward the SSC result.",
    highlights: [
      "Full FBISE / BISE board preparation",
      "Past-paper & mock exam program",
      "Subject specialist masterclasses",
      "Topper mentoring & result clinics",
    ],
    image: "/gen/graduation.png",
  },
  {
    name: "FSc Pre-Medical",
    stage: "College",
    desc: "The medical pathway. Biology, Chemistry, and Physics taught to MDCAT standard — a proven route to top medical colleges.",
    highlights: [
      "Biology, Chemistry, Physics (HSSC)",
      "MDCAT preparation integrated",
      "Anatomy & physiology labs",
      "Medical career counselling",
    ],
    image: "/gen/science-lab.png",
  },
  {
    name: "FSc Pre-Engineering",
    stage: "College",
    desc: "The engineering pathway. Mathematics, Physics, and Chemistry at elite depth — preparing students for NUST, PIEAS, and beyond.",
    highlights: [
      "Maths, Physics, Chemistry (HSSC)",
      "NUST / PIEAS / ECAT preparation",
      "Advanced mechanics & calculus",
      "Engineering university mentoring",
    ],
    image: "/gen/science-lab.png",
  },
  {
    name: "Computer Science",
    stage: "College",
    desc: "The technology pathway. ICS with modern programming, AI foundations, and a launchpad into CS, SE, and data science degrees.",
    highlights: [
      "Computer Science, Maths, Physics",
      "Programming & AI fundamentals",
      "Web & app development projects",
      "Hackathon & tech internship pipeline",
    ],
    image: "/gen/library.png",
  },
];

const MINI_STATS = [
  "FBISE & BISE affiliated",
  "1:15 teacher ratio",
  "100% digital classrooms",
];

const STAGE_COLOR: Record<Stage, string> = {
  "Middle School": "text-emerald-brand",
  "Senior School": "text-gold",
  College: "text-sky-brand",
};

export function Academics() {
  const [active, setActive] = useState(0);
  const program = PROGRAMS[active];

  return (
    <section
      id="academics"
      className="relative overflow-hidden bg-navy py-24 sm:py-32"
    >
      {/* Background grid + radial glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Academic Excellence"
          title="A journey from"
          highlight="Grade 6 to FSc"
          description="A seamless continuum of learning — where each stage is purpose-built, nationally accredited, and designed to carry every student from curious child to confident young scholar."
        />

        {/* Program stepper timeline */}
        <div className="mt-16">
          <div className="flex gap-3 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PROGRAMS.map((p, i) => {
              const isActive = i === active;
              return (
                <button
                  key={p.name}
                  onClick={() => setActive(i)}
                  className="group flex shrink-0 items-center gap-3"
                  aria-label={`View ${p.name}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span
                      className={`relative flex h-3 w-3 items-center justify-center rounded-full transition-all ${
                        isActive
                          ? "scale-125 bg-gold"
                          : "bg-ivory/25 group-hover:bg-ivory/50"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-50" />
                      )}
                    </span>
                  </div>
                  <span
                    className={`whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors sm:text-xs ${
                      isActive
                        ? "text-gold"
                        : "text-ivory/45 group-hover:text-ivory/70"
                    }`}
                  >
                    {p.name}
                  </span>
                  {i < PROGRAMS.length - 1 && (
                    <span className="h-px w-5 bg-ivory/15 sm:w-9" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 overflow-hidden rounded-3xl glass-strong shadow-card-3d lg:grid-cols-2"
            >
              {/* Left: content */}
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${STAGE_COLOR[program.stage]}`}
                  >
                    {program.stage}
                  </span>
                  <span className="h-px w-8 bg-current opacity-40" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/40">
                    Stage {active + 1} of {PROGRAMS.length}
                  </span>
                </div>
                <h3 className="mt-4 font-serif-display text-4xl tracking-tight text-ivory text-shadow-md sm:text-5xl">
                  {program.name}
                </h3>
                <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-ivory/65">
                  {program.desc}
                </p>
                <ul className="mt-6 space-y-3">
                  {program.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-sm text-ivory/80"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <Check className="h-3 w-3" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <a
                  href="#downloads"
                  className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
                >
                  View Curriculum
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Right: image */}
              <div className="relative h-64 overflow-hidden lg:h-auto">
                <img
                  src={program.image}
                  alt={program.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mini stats row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {MINI_STATS.map((s) => (
            <div
              key={s}
              className="flex items-center justify-center gap-2 rounded-2xl glass px-5 py-4 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/70 shadow-card-3d sm:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {s}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
