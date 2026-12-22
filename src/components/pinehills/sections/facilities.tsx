"use client";

import { motion } from "framer-motion";
import {
  Atom,
  FlaskConical,
  Dna,
  Cpu,
  BookOpen,
  Trophy,
  Bus,
  Building2,
  Stethoscope,
  Music,
  MoonStar,
  Coffee,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Magnetic } from "@/components/pinehills/magnetic";

interface Facility {
  icon: LucideIcon;
  name: string;
  description: string;
}

const SMALL_FACILITIES: Facility[] = [
  {
    icon: Atom,
    name: "Physics",
    description: "Optics, mechanics & electronics workstations",
  },
  {
    icon: FlaskConical,
    name: "Chemistry",
    description: "Fume-equipped wet labs for organic analysis",
  },
  {
    icon: Dna,
    name: "Biology",
    description: "Microscopy, dissection & specimen archive",
  },
  {
    icon: Cpu,
    name: "Computer Labs",
    description: "120+ workstations with fibre internet",
  },
  {
    icon: BookOpen,
    name: "Library",
    description: "22,000 volumes + digital research archive",
  },
  {
    icon: Trophy,
    name: "Sports",
    description: "Cricket, football, basketball & athletics",
  },
  {
    icon: Bus,
    name: "Transport",
    description: "Safe routed fleet across Abbottabad region",
  },
  {
    icon: Building2,
    name: "Hostel",
    description: "Supervised residence for boys & girls",
  },
  {
    icon: Stethoscope,
    name: "Medical Room",
    description: "On-campus nurse & daily healthcare",
  },
  {
    icon: Music,
    name: "Auditorium",
    description: "600-seat hall for performance & assembly",
  },
  {
    icon: MoonStar,
    name: "Mosque",
    description: "On-campus mosque for daily prayers",
  },
  {
    icon: Coffee,
    name: "Cafeteria",
    description: "Hygienic meals & supervised dining halls",
  },
];

interface FeatureTile {
  title: string;
  tagline: string;
  description: string;
  image: string;
  stat: string;
  statLabel: string;
}

const FEATURE_TILES: FeatureTile[] = [
  {
    title: "Science Complex",
    tagline: "Physics · Chemistry · Biology",
    description:
      "Eight subject-specialist labs equipped to university standard — where every hypothesis is tested hands-on.",
    image: "/gen/science-lab.png",
    stat: "8",
    statLabel: "Dedicated labs",
  },
  {
    title: "AI & Robotics Lab",
    tagline: "Machine Learning · Robotics · Code",
    description:
      "A future-ready lab where students build autonomous robots, train neural nets, and ship real software.",
    image: "/gen/robotics.png",
    stat: "40+",
    statLabel: "Robots built yearly",
  },
];

export function Facilities() {
  return (
    <section id="facilities" className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* Soft decorative background */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.10) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Facilities"
          title="Spaces engineered for"
          highlight="discovery"
          description="World-class infrastructure built to inspire curiosity and excellence — every room on campus is designed to help students think, build, and grow."
        />

        {/* ===== Bento grid ===== */}
        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4 sm:gap-5">
          {/* Feature tile 1 — Science Complex */}
          <BentoFeature className="col-span-2 row-span-2" feature={FEATURE_TILES[0]} index={0} />

          {/* Surrounding small cards — interleaved */}
          <SmallFacilityCard facility={SMALL_FACILITIES[0]} index={1} />
          <SmallFacilityCard facility={SMALL_FACILITIES[1]} index={2} />

          {/* Feature tile 2 — AI & Robotics Lab */}
          <BentoFeature className="col-span-2 row-span-2" feature={FEATURE_TILES[1]} index={3} />

          <SmallFacilityCard facility={SMALL_FACILITIES[2]} index={4} />
          <SmallFacilityCard facility={SMALL_FACILITIES[3]} index={5} />
          <SmallFacilityCard facility={SMALL_FACILITIES[4]} index={6} />
          <SmallFacilityCard facility={SMALL_FACILITIES[5]} index={7} />
          <SmallFacilityCard facility={SMALL_FACILITIES[6]} index={8} />
          <SmallFacilityCard facility={SMALL_FACILITIES[7]} index={9} />
          <SmallFacilityCard facility={SMALL_FACILITIES[8]} index={10} />
          <SmallFacilityCard facility={SMALL_FACILITIES[9]} index={11} />
          <SmallFacilityCard facility={SMALL_FACILITIES[10]} index={12} />
          <SmallFacilityCard facility={SMALL_FACILITIES[11]} index={13} />
        </div>

        {/* ===== Book a Campus Tour CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col items-center gap-4 text-center"
        >
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            See the campus for yourself. Walk the labs, sit in on a class, and meet the
            faculty who will mentor your child.
          </p>
          <Magnetic as="a" href="#admissions" className="inline-flex">
            <span className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-button-gold transition-transform hover:-translate-y-0.5">
              Book a Campus Tour
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}

/* ===== Feature tile (large) ===== */
function BentoFeature({
  feature,
  className,
  index,
}: {
  feature: FeatureTile;
  className?: string;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-3xl shadow-card-3d ${className ?? ""}`}
    >
      {/* Background image */}
      <img
        src={feature.image}
        alt={feature.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/55 to-navy/30" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-gold/40" />

      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 100%, oklch(0.74 0.135 83 / 0.18), transparent 60%)",
        }}
      />

      <div className="relative flex h-full flex-col justify-end p-6 sm:p-7">
        {/* Stat */}
        <div className="absolute right-5 top-5 text-right">
          <div className="font-serif-display text-4xl leading-none text-gradient-gold text-shadow-gold sm:text-5xl">
            {feature.stat}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/70">
            {feature.statLabel}
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full glass px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
          {feature.tagline}
        </span>
        <h3 className="mt-3 font-serif-display text-2xl tracking-tight text-ivory text-shadow-sm sm:text-3xl">
          {feature.title}
        </h3>
        <p className="mt-2 max-w-md text-sm font-medium leading-relaxed text-ivory/75">
          {feature.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Explore facility
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.article>
  );
}

/* ===== Small facility card ===== */
function SmallFacilityCard({
  facility,
  index,
}: {
  facility: Facility;
  index: number;
}) {
  const Icon = facility.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{
        duration: 0.6,
        delay: (index % 6) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl glass p-5 shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover hover:border-gold/40"
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(80% 60% at 0% 0%, oklch(0.74 0.135 83 / 0.12), transparent 60%)",
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between">
          {/* Icon */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 text-gold ring-1 ring-gold/25 transition-transform duration-500 group-hover:rotate-6">
            <Icon className="h-5 w-5" />
          </div>
          {/* Arrow fades in on hover */}
          <ArrowUpRight className="h-4 w-4 -translate-y-1 text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" />
        </div>

        <h3 className="mt-auto pt-3 font-serif-display text-lg leading-tight tracking-tight text-foreground text-shadow-sm">
          {facility.name}
        </h3>
        <p className="mt-1 text-xs font-medium leading-relaxed text-muted-foreground">
          {facility.description}
        </p>
      </div>
    </motion.article>
  );
}
