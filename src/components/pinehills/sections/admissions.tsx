"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  FileCheck2,
  PenLine,
  CalendarClock,
  Handshake,
  ArrowRight,
  ScrollText,
  Percent,
  Wallet,
} from "lucide-react";
import { SectionHeading } from "../section-heading";
import { Magnetic } from "../magnetic";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Enquiry",
    desc: "Submit the online enquiry or visit campus. Our admissions team responds within 24 hours.",
    detail: "Online / Walk-in",
  },
  {
    icon: FileCheck2,
    title: "Documentation",
    desc: "Submit the admission form with required documents — previous result, B-Form, photographs.",
    detail: "Form + Documents",
  },
  {
    icon: PenLine,
    title: "Entry Test",
    desc: "Sit the grade-appropriate entry assessment in English, Maths & Science (where applicable).",
    detail: "Assessment",
  },
  {
    icon: CalendarClock,
    title: "Interview",
    desc: "A short interview with the student and parents to understand aspirations and alignment.",
    detail: "Student + Parent",
  },
  {
    icon: Handshake,
    title: "Offer & Enrol",
    desc: "Receive your offer, pay the admission fee, and complete enrolment. Welcome to Pine Hills.",
    detail: "Confirmation",
  },
];

const FEES = [
  { stage: "Middle School (6–8)", admission: "Rs. 15,000", tuition: "Rs. 6,500/mo" },
  { stage: "Senior School (9–Matric)", admission: "Rs. 18,000", tuition: "Rs. 7,500/mo" },
  { stage: "FSc / Computer Science", admission: "Rs. 22,000", tuition: "Rs. 9,500/mo" },
];

export function Admissions() {
  return (
    <section id="admissions" className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 40% at 20% 0%, oklch(0.74 0.135 83 / 0.08) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Admissions Open · 2025–26"
          title="Your journey to"
          highlight="Pine Hills"
          description="A clear, four-step admission process designed to welcome the right students — and support families through every stage."
          align="center"
        />

        {/* Timeline */}
        <div className="relative mt-20">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-4">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-background shadow-card-3d transition-all duration-500 group-hover:border-gold group-hover:shadow-button-gold">
                  <span className="absolute inset-0 -z-10 rounded-full bg-gold/10 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
                  <s.icon className="h-5 w-5 text-gold transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold font-mono text-[10px] font-bold text-[oklch(0.16_0.025_264)]">
                    {i + 1}
                  </span>
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {s.detail}
                </div>
                <h3 className="mt-1.5 font-serif-display text-xl text-foreground text-shadow-sm">
                  {s.title}
                </h3>
                <p className="mt-2 text-[13px] font-medium leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic as="a" href="#admissions">
            <span className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-button-gold transition-transform hover:-translate-y-0.5">
              Apply Online
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Magnetic>
          <Magnetic as="a" href="#downloads">
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3.5 text-sm font-semibold text-foreground shadow-button transition-all hover:-translate-y-0.5 hover:bg-foreground/5">
              <ScrollText className="h-4 w-4" /> Download Prospectus
            </span>
          </Magnetic>
          <Magnetic as="a" href="#contact">
            <span className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
              Schedule a Visit
            </span>
          </Magnetic>
        </motion.div>

        {/* Fee + Scholarship */}
        <div className="mt-20 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Fee structure */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card-3d sm:p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/12 text-gold">
                <Wallet className="h-4 w-4" />
              </span>
              <h3 className="font-serif-display text-2xl text-shadow-sm">Fee Structure</h3>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border/60">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-foreground/[0.03] text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Stage</th>
                    <th className="px-5 py-3 font-semibold">Admission</th>
                    <th className="px-5 py-3 font-semibold">Monthly Tuition</th>
                  </tr>
                </thead>
                <tbody>
                  {FEES.map((f) => (
                    <tr
                      key={f.stage}
                      className="border-t border-border/50 transition-colors hover:bg-foreground/[0.02]"
                    >
                      <td className="px-5 py-3.5 font-medium text-foreground">{f.stage}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{f.admission}</td>
                      <td className="px-5 py-3.5 text-foreground">{f.tuition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[12px] text-muted-foreground">
              Indicative fees for the 2025–26 session. Sibling and merit discounts available.
              Contact admissions for the exact, up-to-date structure.
            </p>
          </div>

          {/* Scholarship */}
          <div className="relative overflow-hidden rounded-3xl bg-navy p-6 text-ivory sm:p-8">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06]" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 60% at 100% 0%, oklch(0.74 0.135 83 / 0.2) 0%, transparent 70%)",
              }}
            />
            <div className="relative">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <Percent className="h-4 w-4" />
                </span>
                <h3 className="font-serif-display text-2xl text-shadow-sm">Scholarships</h3>
              </div>
              <p className="text-[13px] leading-relaxed text-ivory/70">
                Pine Hills rewards excellence. Up to{" "}
                <span className="text-gold">100% tuition waiver</span> for outstanding
                students across academics, sports, and need-based categories.
              </p>
              <ul className="mt-5 space-y-2.5 text-[13px] text-ivory/80">
                {[
                  "Merit Scholarship — up to 100%",
                  "Need-Based Financial Aid",
                  "Sibling Discount — 10%",
                  "Board Topper Waiver — 100%",
                ].map((s) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                data-cursor="link"
                className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-gold transition-colors hover:text-gold-soft"
              >
                Talk to admissions <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
