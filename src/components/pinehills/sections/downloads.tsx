"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Wallet,
  BookOpen,
  Shirt,
  Library,
  CalendarDays,
  Bus,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "../section-heading";

const FILES = [
  { icon: FileText, title: "Admission Form", size: "PDF · 1.2 MB", desc: "Complete admission application form for all grades." },
  { icon: Wallet, title: "Fee Structure", size: "PDF · 0.8 MB", desc: "Detailed fee schedule for 2025–26 session." },
  { icon: BookOpen, title: "Prospectus", size: "PDF · 4.6 MB", desc: "Everything about Pine Hills — programs, campus, values." },
  { icon: Shirt, title: "Uniform List", size: "PDF · 0.5 MB", desc: "Approved uniform specifications and vendors." },
  { icon: Library, title: "Book List", size: "PDF · 1.1 MB", desc: "Grade-wise prescribed textbooks and stationery." },
  { icon: CalendarDays, title: "Academic Calendar", size: "PDF · 0.9 MB", desc: "Term dates, exams, holidays and events for 2025–26." },
  { icon: Bus, title: "Transport Routes", size: "PDF · 0.7 MB", desc: "Bus routes, stops and pick-up timings across Abbottabad." },
  { icon: FileText, title: "Scholarship Form", size: "PDF · 0.6 MB", desc: "Merit and need-based scholarship application." },
];

export function Downloads() {
  return (
    <section id="downloads" className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Downloads"
          title="Everything you need,"
          highlight="in one place"
          description="Forms, prospectus, calendars and book lists — ready to download."
          align="center"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FILES.map((f, i) => (
            <motion.a
              key={f.title}
              href="#downloads"
              data-cursor="link"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card-3d-hover"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-[oklch(0.16_0.025_264)] group-hover:rotate-6">
                  <f.icon className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-foreground/[0.04] px-2.5 py-1 font-mono text-[10px] font-medium text-muted-foreground">
                  {f.size}
                </span>
              </div>
              <h3 className="font-serif-display text-lg text-foreground text-shadow-sm">{f.title}</h3>
              <p className="mt-1.5 text-[12.5px] font-medium leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-[12.5px] font-semibold text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Download className="h-3.5 w-3.5" /> Download
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
              <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/30" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
