"use client";

import { motion } from "framer-motion";
import {
  Award,
  HandHeart,
  GraduationCap,
  Globe2,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Magnetic } from "@/components/pinehills/magnetic";
import { usePageStore } from "@/lib/page-store";

type Tier = {
  icon: LucideIcon;
  name: string;
  amount: string;
  accent: string;
  accentSoft: string;
  tagline: string;
  eligibility: string[];
  deadline: string;
};

const TIERS: Tier[] = [
  {
    icon: Award,
    name: "Merit Scholarship",
    amount: "Up to 100%",
    accent: "#c9a24b",
    accentSoft: "#f5e9c8",
    tagline: "For position holders & high achievers",
    eligibility: [
      "FBISE/BISE board position holders",
      "Matric with 90%+ marks",
      "FSc Part-I 85%+ aggregate",
      "Renewable each year on performance",
    ],
    deadline: "30 days after admission offer",
  },
  {
    icon: HandHeart,
    name: "Need-Based Aid",
    amount: "25–90%",
    accent: "#10a578",
    accentSoft: "#d4f0e4",
    tagline: "For families who need a helping hand",
    eligibility: [
      "Demonstrated financial need",
      "Maintain 70%+ academic standing",
      "Pine Hills financial aid form required",
      "Confidential — no stigma, ever",
    ],
    deadline: "Rolling — apply anytime",
  },
  {
    icon: GraduationCap,
    name: "Sibling Concession",
    amount: "10–20%",
    accent: "#14b8a6",
    accentSoft: "#cdf2ec",
    tagline: "Two or more siblings enrolled",
    eligibility: [
      "2+ siblings concurrently enrolled",
      "10% off for 2nd sibling",
      "20% off for 3rd sibling onward",
      "Applied automatically to fee",
    ],
    deadline: "Automatic at enrolment",
  },
  {
    icon: Globe2,
    name: "Talent Scholarship",
    amount: "Up to 75%",
    accent: "#8b5cf6",
    accentSoft: "#e6dcfb",
    tagline: "Sports, debate, robotics, arts",
    eligibility: [
      "National-level achievement",
      "Inter-board competition winners",
      "Audition/portfolio required",
      "Faculty panel interview",
    ],
    deadline: "Before annual intake closes",
  },
];

const EXTERNAL: { name: string; body: string; amount: string; url: string; accent: string }[] = [
  {
    name: "HEC Undergraduate Scholarship",
    body: "Higher Education Commission, Pakistan",
    amount: "Full tuition + stipend",
    url: "https://hec.gov.pk",
    accent: "#c9a24b",
  },
  {
    name: "PEEF Scholarships",
    body: "Punjab Educational Endowment Fund",
    amount: "Up to Rs. 25,000 / semester",
    url: "https://peef.org.pk",
    accent: "#10a578",
  },
  {
    name: "Pakistan Bait-ul-Mal",
    body: "Govt. of Pakistan — for needy students",
    amount: "Stipend + tuition",
    url: "https://baitulmal.gov.pk",
    accent: "#14b8a6",
  },
  {
    name: "USAID Pakistan Scholarship",
    body: "For higher education pathways",
    amount: "Full funding (degree-level)",
    url: "https://usaid.gov/pakistan",
    accent: "#38bdf8",
  },
];

export function Scholarships() {
  const navigate = usePageStore((s) => s.navigate);

  return (
    <section
      id="scholarships"
      className="relative overflow-hidden bg-cream/40 py-24 sm:py-32"
    >
      {/* Decorative accent orbs */}
      <div
        className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #c9a24b 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #10a578 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Scholarships & Financial Aid"
          title="Talent should never be"
          highlight="priced out"
          description="Over Rs. 18 million awarded each year. Pine Hills is committed to making world-class education accessible to every deserving student in Pakistan — regardless of background."
        />

        {/* Tier cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.09,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:shadow-card-3d-hover"
              style={{ borderTopColor: tier.accent, borderTopWidth: 3 }}
            >
              {/* Hover accent glow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(80% 60% at 0% 0%, ${tier.accent}1a, transparent 60%)`,
                }}
              />

              <div className="relative flex flex-col flex-1">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${tier.accent}, ${tier.accentSoft})`,
                  }}
                >
                  <tier.icon className="h-5 w-5 text-white" />
                </div>

                <h3
                  className="mt-5 font-serif-display text-xl tracking-tight text-foreground text-shadow-sm"
                >
                  {tier.name}
                </h3>
                <div
                  className="mt-1 font-serif-display text-3xl tracking-tight text-shadow-md"
                  style={{ color: tier.accent }}
                >
                  {tier.amount}
                  <span className="ml-1 text-xs font-sans font-medium uppercase tracking-wider text-muted-foreground">
                    off
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{tier.tagline}</p>

                <ul className="mt-5 flex-1 space-y-2">
                  {tier.eligibility.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/75"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 flex-shrink-0"
                        style={{ color: tier.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-border/60 pt-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Deadline
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-foreground">
                    {tier.deadline}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* External scholarships band */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8 }}
          className="mt-12 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card-3d sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                <Sparkles className="h-3.5 w-3.5" />
                Beyond Pine Hills
              </div>
              <h3 className="mt-3 font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
                National scholarships we help you win
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Our counselling team guides every student through external
                scholarship applications — from HEC to PEEF to international
                opportunities.
              </p>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              {EXTERNAL.map((ext) => (
                <a
                  key={ext.name}
                  href={ext.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/ext flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-3d-hover"
                >
                  <div
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl font-serif-display text-sm font-bold text-white shadow-button"
                    style={{ background: ext.accent }}
                  >
                    {ext.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-foreground">
                      {ext.name}
                    </div>
                    <div className="truncate text-[10px] text-muted-foreground">
                      {ext.amount}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-all group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5"
                    style={{ color: ext.accent }}
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 text-center"
        >
          <Magnetic as="div" className="inline-block">
            <button
              onClick={() => navigate("apply")}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-[oklch(0.18_0.03_264)] shadow-button-gold transition-transform hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
              <span className="relative inline-flex items-center gap-2">
                Apply for a scholarship
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </Magnetic>
          <p className="text-xs text-muted-foreground">
            Confidential financial aid conversation — book with our admissions
            team anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
