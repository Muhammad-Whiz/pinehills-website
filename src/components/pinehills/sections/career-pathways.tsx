"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Cpu,
  Beaker,
  Building2,
  Plane,
  Palette,
  Scale,
  Microscope,
  ArrowRight,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { usePageStore } from "@/lib/page-store";

type Pathway = {
  icon: LucideIcon;
  field: string;
  fscTrack: string;
  entryTest: string;
  targetUnis: string[];
  careers: string[];
  accent: string;
  accentSoft: string;
};

const PATHWAYS: Pathway[] = [
  {
    icon: Stethoscope,
    field: "Medicine & Dentistry",
    fscTrack: "FSc Pre-Medical",
    entryTest: "MDCAT (NMDCAT)",
    targetUnis: ["AIMC", "KEMU", "SIMS", "Rawal Medical", "Ayub Medical"],
    careers: ["Doctor (MBBS)", "Dentist (BDS)", "Surgeon", "Pharmacist", "Public Health"],
    accent: "#f43f5e",
    accentSoft: "#fde0e6",
  },
  {
    icon: Cpu,
    field: "Engineering & Tech",
    fscTrack: "FSc Pre-Engineering",
    entryTest: "ECAT / NUST / GIKI",
    targetUnis: ["NUST", "UET Lahore", "GIKI", "PIEAS", "FAST-NUCES"],
    careers: ["Mechanical Eng.", "Electrical Eng.", "Civil Eng.", "Software Eng.", "Aerospace"],
    accent: "#38bdf8",
    accentSoft: "#dcf3fd",
  },
  {
    icon: Beaker,
    field: "Pure Sciences",
    fscTrack: "FSc Pre-Engineering / Medical",
    entryTest: "University-specific",
    targetUnis: ["QAU Islamabad", "Peshawar University", "GC University"],
    careers: ["Physicist", "Chemist", "Mathematician", "Researcher", "Academic"],
    accent: "#10a578",
    accentSoft: "#d4f0e4",
  },
  {
    icon: Building2,
    field: "Business & Commerce",
    fscTrack: "ICS / I.Com",
    entryTest: "NAT / LCAT / SAT",
    targetUnis: ["LUMS", "IBA Karachi", "FAST-NUCES", "Quaid-i-Azam University"],
    careers: ["Entrepreneur", "Accountant", "Financier", "Manager", "Economist"],
    accent: "#c9a24b",
    accentSoft: "#f5e9c8",
  },
  {
    icon: Plane,
    field: "Computer Science",
    fscTrack: "ICS (Stats/Math + CS)",
    entryTest: "NUST / FAST / SAT",
    targetUnis: ["FAST-NUCES", "NUST", "GIKI", "PUCIT", "LUMS"],
    careers: ["Software Dev", "AI Engineer", "Data Scientist", "Cybersecurity", "Product Mgr"],
    accent: "#8b5cf6",
    accentSoft: "#e6dcfb",
  },
  {
    icon: Scale,
    field: "Law & Civil Service",
    fscTrack: "FA / FSc (any)",
    entryTest: "LAT / CSS (post-grad)",
    targetUnis: ["Punjab Law College", "IIUI Law", "QAU Law", "Khyber Law College"],
    careers: ["Lawyer", "Judge", "Civil Servant", "Diplomat", "Policy Analyst"],
    accent: "#f59e0b",
    accentSoft: "#fde9c8",
  },
  {
    icon: Palette,
    field: "Architecture & Design",
    fscTrack: "FSc Pre-Engineering",
    entryTest: "NCA Entry Test",
    targetUnis: ["NCA Lahore", "NCA Rawalpindi", "UET Architecture"],
    careers: ["Architect", "Urban Planner", "Interior Designer", "Product Designer"],
    accent: "#14b8a6",
    accentSoft: "#cdf2ec",
  },
  {
    icon: Microscope,
    field: "Allied Health",
    fscTrack: "FSc Pre-Medical",
    entryTest: "University-specific",
    targetUnis: ["Riphah", "Shifa Tameer", "KIHS", "Aptech Medical"],
    careers: ["Physiotherapist", "Radiologist", "Nutritionist", "Lab Tech", "Nursing"],
    accent: "#0ea5e9",
    accentSoft: "#d6ecfb",
  },
];

const STEPS = [
  { phase: "Grade 8–9", action: "Discover strengths", detail: "Career counselling sessions & aptitude tests" },
  { phase: "Grade 10", action: "Choose Matric stream", detail: "Science / Computer / Arts selection" },
  { phase: "FSc Part I", action: "Pick intermediate track", detail: "Pre-Med / Pre-Eng / ICS / I.Com / FA" },
  { phase: "FSc Part II", action: "Prepare for entry tests", detail: "MDCAT / ECAT / NUST / SAT coaching" },
  { phase: "Graduation", action: "University applications", detail: "Apply to top local & foreign universities" },
];

export function CareerPathways() {
  const navigate = usePageStore((s) => s.navigate);

  return (
    <section
      id="pathways"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Career Pathways"
          title="From FSc to your"
          highlight="dream career"
          description="Every Pine Hills student gets structured career counselling — mapping subjects to entry tests, universities, and real careers. Here's how your journey unfolds."
        />

        {/* Journey timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card-3d sm:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-gold-soft text-white shadow-button-gold">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif-display text-xl tracking-tight text-foreground text-shadow-sm">
                Your 5-step journey
              </h3>
              <p className="text-xs text-muted-foreground">
                Structured guidance from Grade 8 to university admission
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl border border-border/60 bg-background/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-2xl text-gradient-gold text-shadow-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {step.phase}
                  </span>
                </div>
                <div className="mt-2 text-sm font-semibold text-foreground">
                  {step.action}
                </div>
                <div className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {step.detail}
                </div>
                {i < STEPS.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-gold/40 lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pathway cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PATHWAYS.map((path, i) => (
            <motion.div
              key={path.field}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.7,
                delay: (i % 4) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(80% 60% at 100% 0%, ${path.accent}1a, transparent 60%)`,
                }}
              />

              <div className="relative flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${path.accent}, ${path.accentSoft})`,
                  }}
                >
                  <path.icon className="h-5 w-5 text-white" />
                </div>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    background: `${path.accent}15`,
                    color: path.accent,
                  }}
                >
                  {path.fscTrack}
                </span>
              </div>

              <h3 className="relative mt-4 font-serif-display text-lg tracking-tight text-foreground text-shadow-sm">
                {path.field}
              </h3>

              <div className="relative mt-3 space-y-2 text-xs">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Entry Test
                  </div>
                  <div className="mt-0.5 font-medium text-foreground">
                    {path.entryTest}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Target Universities
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {path.targetUnis.slice(0, 3).map((uni) => (
                      <span
                        key={uni}
                        className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-foreground/70"
                      >
                        {uni}
                      </span>
                    ))}
                    {path.targetUnis.length > 3 && (
                      <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        +{path.targetUnis.length - 3}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Careers
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-foreground/75">
                    {path.careers.slice(0, 4).join(" · ")}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col items-center justify-center gap-3 text-center"
        >
          <button
            onClick={() => navigate("contact")}
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-button transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-card-3d-hover"
          >
            Book a career counselling session
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <p className="text-xs text-muted-foreground">
            Free for all enrolled students · Available in-person & online
          </p>
        </motion.div>
      </div>
    </section>
  );
}
