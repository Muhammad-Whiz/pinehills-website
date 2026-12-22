"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Counter } from "@/components/pinehills/counter";
import { Magnetic } from "@/components/pinehills/magnetic";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

interface MiniStat {
  to: number;
  suffix?: string;
  label: string;
}

const MINI_STATS: MiniStat[] = [
  { to: 100, suffix: "+", label: "Faculty" },
  { to: 15, suffix: ":1", label: "Ratio" },
  { to: 85, suffix: "%", label: "Postgrad" },
];

type Department =
  | "Leadership"
  | "Science"
  | "Mathematics"
  | "English"
  | "Computer Science";

interface FacultyMember {
  name: string;
  initials: string;
  role: string;
  qualification: string;
  department: Department;
  years: number;
  achievement: string;
}

const FACULTY: FacultyMember[] = [
  {
    name: "Dr. Ayesha Kamran",
    initials: "Dr. A.K.",
    role: "Principal",
    qualification: "PhD Education, University of the Punjab",
    department: "Leadership",
    years: 28,
    achievement:
      "Authored the school's character curriculum adopted across 14 campuses nationwide.",
  },
  {
    name: "Dr. Saeed Rahman",
    initials: "Dr. S.R.",
    role: "Vice Principal",
    qualification: "MPhil Physics, Quaid-i-Azam University",
    department: "Leadership",
    years: 20,
    achievement:
      "Led the FSc cohort to a 98% FBISE pass rate for five consecutive years.",
  },
  {
    name: "Dr. Maria Iqbal",
    initials: "Dr. M.I.",
    role: "Head of Science",
    qualification: "PhD Physics, Quaid-i-Azam University",
    department: "Science",
    years: 18,
    achievement:
      "Mentored 12 national Physics Olympiad medalists since 2018.",
  },
  {
    name: "Dr. Nadia Aslam",
    initials: "Dr. N.A.",
    role: "Head of Mathematics",
    qualification: "MPhil Mathematics, University of Peshawar",
    department: "Mathematics",
    years: 22,
    achievement:
      "Trained the Abbottabad board's top Maths scorer in 2023 and 2024.",
  },
  {
    name: "Dr. Farah Hussain",
    initials: "Dr. F.H.",
    role: "Head of English",
    qualification: "PhD English Literature, University of Karachi",
    department: "English",
    years: 16,
    achievement:
      "Founded the debate society that has won three regional championships.",
  },
  {
    name: "Dr. Bilal Khan",
    initials: "Dr. B.K.",
    role: "Head of Computer Science",
    qualification: "MS Computer Science, NUST Islamabad",
    department: "Computer Science",
    years: 14,
    achievement:
      "Built the AI & Robotics Lab and coached the 2024 National Robotics winners.",
  },
];

const DEPT_COLOR: Record<Department, string> = {
  Leadership: "text-gold",
  Science: "text-emerald-brand",
  Mathematics: "text-sky-brand",
  English: "text-gold-soft",
  "Computer Science": "text-slate-brand",
};

export function Faculty() {
  return (
    <section
      id="faculty"
      className="relative overflow-hidden bg-navy py-24 sm:py-32"
    >
      {/* Background grid + radial glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96"
        style={{
          background:
            "radial-gradient(70% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.16) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 100%, oklch(0.6 0.12 162 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Faculty"
          title="Mentors who"
          highlight="inspire greatness"
          description="A faculty of scholars, scientists and storytellers dedicated to your child's potential — every member chosen for mastery of subject and devotion to teaching."
        />

        {/* ===== Mini stats row with Counter ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
        >
          {MINI_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-2xl glass p-6 text-center shadow-card-3d"
            >
              {i !== 0 && (
                <span className="absolute left-0 top-1/2 hidden h-10 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/15 to-transparent sm:block" />
              )}
              <div className="font-serif-display text-5xl tracking-tight text-gradient-gold text-shadow-gold sm:text-6xl">
                <Counter to={stat.to} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/60">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* ===== Faculty spotlight carousel ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-16"
        >
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 sm:-ml-6">
              {FACULTY.map((member, i) => (
                <CarouselItem
                  key={member.name}
                  className="basis-full pl-4 sm:basis-1/2 sm:pl-6 lg:basis-1/3"
                >
                  <FacultyCard member={member} index={i} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 top-auto bottom-4 sm:left-2 sm:bottom-4 sm:top-auto" />
            <CarouselNext className="right-2 top-auto bottom-4 sm:right-2 sm:bottom-4 sm:top-auto" />
          </Carousel>
        </motion.div>

        {/* ===== Meet the full faculty ghost link ===== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex justify-center"
        >
          <Magnetic as="a" href="#faculty" className="inline-flex">
            <span className="group inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-6 py-3 text-sm font-semibold text-gold shadow-button transition-all hover:-translate-y-0.5 hover:bg-gold/10">
              Meet the full faculty
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}

/* ===== Faculty spotlight card ===== */
function FacultyCard({
  member,
  index,
}: {
  member: FacultyMember;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative h-full overflow-hidden rounded-2xl glass-strong p-6 shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover hover:border-gold/40"
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(80% 50% at 50% 0%, oklch(0.74 0.135 83 / 0.12), transparent 60%)",
        }}
      />

      <div className="relative">
        {/* Spotlight tag */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Spotlight
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${DEPT_COLOR[member.department]}`}
          >
            {member.department}
          </span>
        </div>

        {/* Portrait area with initials (no real photo) */}
        <div className="relative mt-5 aspect-[3/4] w-full overflow-hidden rounded-xl">
          {/* Navy gradient backdrop */}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-soft via-navy to-[oklch(0.18_0.03_264)]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 30%, oklch(0.74 0.135 83 / 0.16) 0%, transparent 70%)",
            }}
          />
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.08]" />

          {/* Gold gradient circle with initials */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-center shadow-button-gold sm:h-28 sm:w-28">
              <span className="font-serif-display text-lg leading-tight tracking-tight text-[oklch(0.16_0.025_264)] sm:text-xl">
                {member.initials}
              </span>
            </div>
          </div>

          {/* Years badge */}
          <div className="absolute bottom-3 left-3 rounded-full glass px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/85">
            {member.years} yrs exp.
          </div>
        </div>

        {/* Details */}
        <div className="mt-5">
          <h3 className="font-serif-display text-xl leading-snug tracking-tight text-ivory text-shadow-sm">
            {member.name}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-gold/30 bg-gold/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              {member.role}
            </span>
          </div>
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-ivory/55">
            {member.qualification}
          </p>
          <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ivory/70">
            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
            {member.achievement}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
