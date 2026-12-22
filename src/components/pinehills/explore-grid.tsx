"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  FlaskConical,
  Trophy,
  Users,
  Building2,
  Award,
  ArrowUpRight,
} from "lucide-react";
import { usePageStore } from "@/lib/page-store";
import { PAGES, accentHex, type PageId } from "@/lib/site";

const CARDS: {
  to: PageId;
  icon: React.ReactNode;
  title: string;
  desc: string;
  n: string;
}[] = [
  { to: "about", icon: <Building2 className="h-5 w-5" />, title: "About Pine Hills", desc: "Our story, mission, and the values that shape every student.", n: "01" },
  { to: "academics", icon: <GraduationCap className="h-5 w-5" />, title: "Academics", desc: "From Grade 6 to FSc — a curriculum built for distinction.", n: "02" },
  { to: "campus", icon: <Users className="h-5 w-5" />, title: "Campus Life", desc: "Sports, clubs, Olympiads, fairs — life beyond the classroom.", n: "03" },
  { to: "facilities", icon: <FlaskConical className="h-5 w-5" />, title: "Facilities", desc: "Labs, libraries, robotics, sports complex — purpose-built.", n: "04" },
  { to: "faculty", icon: <Users className="h-5 w-5" />, title: "Faculty", desc: "100+ expert educators mentoring every learner.", n: "05" },
  { to: "results", icon: <Trophy className="h-5 w-5" />, title: "Board Results", desc: "FBISE & BISE results, toppers, and a legacy of excellence.", n: "06" },
];

export function ExploreGrid() {
  const navigate = usePageStore((s) => s.navigate);
  return (
    <section className="relative bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Explore Pine Hills
            </div>
            <h2 className="max-w-2xl font-serif-display text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-[3.4rem]">
              Six doors into a{" "}
              <span className="text-gradient-gold italic">world of learning</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Every page is a chapter — a cinematic video, a distinct colour, and a
            deep look at what makes Pine Hills exceptional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c, i) => {
            const accent = accentHex(PAGES[c.to].accent);
            return (
              <motion.button
                key={c.to}
                onClick={() => navigate(c.to)}
                data-cursor="link"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 text-left shadow-lg transition-shadow hover:shadow-2xl"
              >
                {/* accent glow */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: accent }}
                />
                <div className="relative flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                    style={{ background: `linear-gradient(135deg, ${accent}, ${accent}bb)` }}
                  >
                    {c.icon}
                  </div>
                  <span
                    className="font-serif-display text-3xl opacity-20 transition-opacity group-hover:opacity-40"
                    style={{ color: accent }}
                  >
                    {c.n}
                  </span>
                </div>
                <h3 className="relative mt-6 font-serif-display text-2xl text-foreground">
                  {c.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
                <div className="relative mt-6 flex items-center gap-1.5 text-sm font-semibold" style={{ color: accent }}>
                  Explore
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </div>
                {/* bottom accent line */}
                <span
                  className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: accent }}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
