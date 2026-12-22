"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock, MapPin, CalendarCheck } from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Magnetic } from "@/components/pinehills/magnetic";
import { cn } from "@/lib/utils";

type Category =
  | "Admissions"
  | "Board Results"
  | "Competitions"
  | "Events"
  | "Achievements";

interface NewsItem {
  id: number;
  title: string;
  category: Category;
  date: string;
  excerpt: string;
  image: string;
}

const FILTERS: ("All" | Category)[] = [
  "All",
  "Admissions",
  "Board Results",
  "Competitions",
  "Events",
  "Achievements",
];

const NEWS: NewsItem[] = [
  {
    id: 1,
    title: "Pine Hills celebrates record FBISE Matric results 2024",
    category: "Board Results",
    date: "Aug 22, 2024",
    excerpt:
      "98% pass rate with 14 students securing A+ grades across science and computer groups.",
    image: "/gen/graduation.png",
  },
  {
    id: 2,
    title: "Admissions open for 2025–26 academic session",
    category: "Admissions",
    date: "Feb 03, 2025",
    excerpt:
      "Applications invited for Grade 6 through FSc. Limited seats, merit-based entry.",
    image: "/campus-1.jpg",
  },
  {
    id: 3,
    title: "Pine Hills wins Inter-School Robotics Challenge 2024",
    category: "Competitions",
    date: "Nov 18, 2024",
    excerpt:
      "Our AI club secured first place among 38 schools at the National Robotics Olympiad qualifier.",
    image: "/gen/science-lab.png",
  },
  {
    id: 4,
    title: "Annual Science & Innovation Fair draws 1,200 visitors",
    category: "Events",
    date: "Dec 09, 2024",
    excerpt:
      "Students showcased 64 research projects spanning renewable energy, AI, and biotech.",
    image: "/gen/library.png",
  },
  {
    id: 5,
    title: "FSc student named national biology olympiad gold medalist",
    category: "Achievements",
    date: "Jan 14, 2025",
    excerpt:
      "Hira Khan (FSc Pre-Medical) earns a gold medal at the National Biology Olympiad.",
    image: "/campus-5.jpg",
  },
  {
    id: 6,
    title: "Pine Hills launches AI & Computational Thinking lab",
    category: "Events",
    date: "Oct 02, 2024",
    excerpt:
      "A new dedicated lab brings machine learning, robotics, and Python to Grades 8–FSc.",
    image: "/gen/hero-poster.png",
  },
];

interface UpcomingEvent {
  id: number;
  day: string;
  month: string;
  title: string;
  location: string;
  time: string;
}

const EVENTS: UpcomingEvent[] = [
  {
    id: 1,
    day: "14",
    month: "MAR",
    title: "Annual Sports Gala 2025",
    location: "Pine Hills Sports Ground",
    time: "09:00 AM – 04:00 PM",
  },
  {
    id: 2,
    day: "28",
    month: "MAR",
    title: "Science & Innovation Fair",
    location: "STEM Block, Hall A",
    time: "10:00 AM – 02:00 PM",
  },
  {
    id: 3,
    day: "05",
    month: "APR",
    title: "Parent-Teacher Meeting (Mid-Term)",
    location: "Respective Classrooms",
    time: "11:00 AM – 01:30 PM",
  },
  {
    id: 4,
    day: "19",
    month: "APR",
    title: "Inter-house Debate Championship",
    location: "Auditorium, Block C",
    time: "09:30 AM – 12:30 PM",
  },
];

export function NewsEvents() {
  const [active, setActive] = useState<"All" | Category>("All");
  const filtered =
    active === "All" ? NEWS : NEWS.filter((n) => n.category === active);

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="News & Events"
            title="What's happening"
            highlight="on campus"
            description="From board toppers to science fairs, here is the latest from the Pine Hills community in Abbottabad."
            align="left"
          />
          <Magnetic as="a" href="#events" className="shrink-0">
            <span className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-gold/40 hover:text-gold">
              View all
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Magnetic>
        </div>

        {/* Category filter chips */}
        <div className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                aria-pressed={isActive}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                  isActive
                    ? "text-[oklch(0.18_0.03_264)]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="news-filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-gold to-gold-soft shadow-button-gold"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                {!isActive && (
                  <span className="absolute inset-0 -z-10 rounded-full border border-border" />
                )}
                {f}
              </button>
            );
          })}
        </div>

        {/* News grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:shadow-card-3d-hover"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-gold/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[oklch(0.16_0.025_264)] shadow-button-gold">
                    {item.category}
                  </span>
                </div>
                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5 text-gold" />
                    {item.date}
                  </div>
                  <h3 className="mt-3 font-serif-display text-xl leading-snug tracking-tight text-foreground text-shadow-sm transition-colors group-hover:text-gold">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-muted-foreground">
                    {item.excerpt}
                  </p>
                  <a
                    href="#events"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-soft"
                  >
                    Read more
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Upcoming events */}
        <div className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70" />
                Upcoming Events
              </div>
              <h3 className="mt-3 font-serif-display text-3xl tracking-tight text-foreground text-shadow-sm sm:text-4xl">
                Mark your calendar
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {EVENTS.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-5 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:border-gold/30 hover:shadow-card-3d-hover"
              >
                {/* Date block */}
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-gold/20 bg-cream/50 text-center">
                  <span className="font-serif-display text-3xl leading-none text-gold text-shadow-gold">
                    {ev.day}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {ev.month}
                  </span>
                </div>
                {/* Details */}
                <div className="min-w-0 flex-1">
                  <h4 className="font-serif-display text-lg leading-snug tracking-tight text-foreground text-shadow-sm transition-colors group-hover:text-gold">
                    {ev.title}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-gold/70" />
                      {ev.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gold/70" />
                      {ev.time}
                    </span>
                  </div>
                </div>
                {/* RSVP */}
                <button className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground shadow-button transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold sm:inline-flex">
                  <CalendarCheck className="h-3.5 w-3.5" />
                  RSVP
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
