"use client";

import { motion } from "framer-motion";
import { Counter } from "@/components/pinehills/counter";

interface Stat {
  to: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

const STATS: Stat[] = [
  { to: 20, suffix: "+", label: "Years of Excellence" },
  { to: 5000, suffix: "+", label: "Students Nurtured" },
  { to: 100, suffix: "+", label: "Expert Faculty" },
  { to: 98, suffix: "%", label: "Board Results" },
  { to: 25, suffix: "+", label: "Science & AI Labs" },
  { to: 100, suffix: "%", label: "Digital Campus" },
];

const ACCOLADES = [
  "FBISE Affiliated",
  "HEC Recognized",
  "BISE Abbottabad",
  "Character First",
  "Since 2005",
  "STEM Certified",
  "ISO 9001 Quality",
  "Future Ready",
];

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
      {/* Background grid + radial gold glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            "radial-gradient(70% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.16) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top gold line */}
        <div className="gold-line h-px w-full" />

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-y-12 py-12 sm:grid-cols-3 sm:gap-y-16 lg:grid-cols-6 lg:gap-0">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col items-center px-4 text-center"
            >
              {/* Vertical divider (desktop) */}
              {i !== 0 && (
                <span className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/15 to-transparent lg:block" />
              )}
              <div className="font-serif-display text-5xl tracking-tight text-gradient-gold text-shadow-gold sm:text-6xl">
                <Counter
                  to={stat.to}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </div>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/60">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom gold line */}
        <div className="gold-line h-px w-full" />
      </div>

      {/* Accolade marquee */}
      <div className="relative z-10 mt-12 overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          {[...ACCOLADES, ...ACCOLADES].map((word, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-8 px-4 text-xs font-medium uppercase tracking-[0.3em] text-ivory/40"
            >
              <span>{word}</span>
              <span className="h-1 w-1 rounded-full bg-gold/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
