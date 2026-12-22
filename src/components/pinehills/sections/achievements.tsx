"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Medal, Star, ArrowUpRight, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Counter } from "@/components/pinehills/counter";
import { Magnetic } from "@/components/pinehills/magnetic";

interface BigStat {
  to: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
}

const BIG_STATS: BigStat[] = [
  { to: 500, suffix: "+", label: "Board Position Holders", icon: Award },
  { to: 120, suffix: "+", label: "Olympiad Medals", icon: Medal },
  { to: 75, suffix: "+", label: "Sports Trophies", icon: Trophy },
  { to: 40, suffix: "+", label: "Science Fair Awards", icon: Star },
];

interface Highlight {
  icon: LucideIcon;
  student: string;
  achievement: string;
  detail: string;
  year: string;
}

const HIGHLIGHTS: Highlight[] = [
  {
    icon: Award,
    student: "Ayesha Khan",
    achievement: "1st Position — BISE Abbottabad Matric",
    detail: "Topped the Abbottabad board with 1,095 out of 1,100 marks in the SSC examinations.",
    year: "2024",
  },
  {
    icon: Medal,
    student: "Hamza Iqbal",
    achievement: "Gold Medal — National Science Olympiad",
    detail: "Awarded gold in Physics at the National Science Olympiad, qualifying for the international round.",
    year: "2024",
  },
  {
    icon: Trophy,
    student: "Inter-House Falcons",
    achievement: "Champions — All-Pakistan Schools Debate",
    detail: "The Falcons house lifted the regional debate trophy after an undefeated tournament run.",
    year: "2025",
  },
  {
    icon: Star,
    student: "Zainab Riaz",
    achievement: "Best Project — National Robotics Challenge",
    detail: "Built an autonomous waste-sorting robot, winning the judges' innovation award.",
    year: "2025",
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-navy py-24 sm:py-32"
    >
      {/* Background grid + radial gold glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96"
        style={{
          background:
            "radial-gradient(70% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.18) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 100%, oklch(0.6 0.12 162 / 0.1) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Student Achievements"
          title="Where effort becomes"
          highlight="excellence"
          description="Across board examinations, national olympiads, and the sports field — Pine Hills students turn disciplined preparation into results that echo well beyond the campus gates."
        />

        {/* Big counters row */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {BIG_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden rounded-2xl glass p-6 text-center shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover hover:border-gold/30"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(80% 60% at 50% 0%, oklch(0.74 0.135 83 / 0.12), transparent 60%)",
                }}
              />
              <div className="relative">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-[oklch(0.16_0.025_264)] shadow-button-gold">
                  <stat.icon className="h-4.5 w-4.5" />
                </div>
                <div className="mt-4 font-serif-display text-4xl tracking-tight text-gradient-gold text-shadow-gold sm:text-5xl">
                  <Counter to={stat.to} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/60">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Showcase grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {HIGHLIGHTS.map((h, i) => (
            <motion.article
              key={h.student}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl glass p-7 shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover hover:border-gold/40"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(70% 60% at 100% 0%, oklch(0.74 0.135 83 / 0.1), transparent 60%)",
                }}
              />
              <div className="relative flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 text-gold ring-1 ring-gold/30">
                  <h.icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif-display text-xl tracking-tight text-ivory text-shadow-sm">
                      {h.student}
                    </h3>
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {h.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-gold-soft">
                    {h.achievement}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ivory/65">
                    {h.detail}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Wall of fame CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex justify-center"
        >
          <Magnetic as="a" href="#results" className="inline-flex">
            <span className="group inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-6 py-3 text-sm font-semibold text-gold shadow-button transition-all hover:-translate-y-0.5 hover:bg-gold/10">
              Explore the Wall of Fame
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
