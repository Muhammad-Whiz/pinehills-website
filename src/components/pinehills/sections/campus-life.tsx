"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Trophy,
  FlaskConical,
  MessageSquare,
  Users,
  Plane,
  PartyPopper,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";
import { RevealText } from "@/components/pinehills/reveal-text";
import { SectionHeading } from "@/components/pinehills/section-heading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

interface LifeCard {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}

const LIFE_CARDS: LifeCard[] = [
  {
    icon: Trophy,
    number: "01",
    title: "Sports & Athletics",
    description:
      "Cricket, football, basketball, athletics and table tennis — with inter-house leagues, dedicated coaches, and championship-grade grounds.",
  },
  {
    icon: FlaskConical,
    number: "02",
    title: "Science Fair",
    description:
      "An annual showcase where every student presents original research — from renewable energy models to biotech experiments judged by university faculty.",
  },
  {
    icon: MessageSquare,
    number: "03",
    title: "Debates & Olympiads",
    description:
      "English and Urdu debate societies plus Maths, Physics, and Biology olympiad coaching — producing national medalists year after year.",
  },
  {
    icon: Users,
    number: "04",
    title: "Clubs & Societies",
    description:
      "Robotics, drama, journalism, astronomy, coding, and the Quran & Seerah circle. Twenty-plus student-led clubs meet weekly across campus.",
  },
  {
    icon: Plane,
    number: "05",
    title: "Educational Trips",
    description:
      "Field visits to universities, industries, and Pakistan's northern valleys — extending the classroom into the mountains and the marketplace.",
  },
  {
    icon: PartyPopper,
    number: "06",
    title: "Annual Day",
    description:
      "A grand evening of performance, awards, and parent participation — celebrating the year's achievements with music, theatre, and tableau.",
  },
];

interface MomentShot {
  image: string;
  caption: string;
  tag: string;
}

const MOMENTS: MomentShot[] = [
  {
    image: "/campus-1.jpg",
    caption: "Morning assembly on the main lawn",
    tag: "Community",
  },
  {
    image: "/gen/science-lab.png",
    caption: "FSc Pre-Medical students in the biology lab",
    tag: "Academics",
  },
  {
    image: "/campus-2.webp",
    caption: "Inter-house cricket championship, finals",
    tag: "Athletics",
  },
  {
    image: "/gen/library.png",
    caption: "Quiet hours in the research library",
    tag: "Study",
  },
  {
    image: "/campus-3.webp",
    caption: "Robotics club testing autonomous bots",
    tag: "Innovation",
  },
  {
    image: "/gen/graduation.png",
    caption: "FSc graduating class — Class of 2024",
    tag: "Milestone",
  },
];

export function CampusLife() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  // Parallax: image translates 0 → 15% (slower than scroll)
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  return (
    <section id="campus" className="relative overflow-hidden bg-navy">
      {/* ===== Cinematic parallax header ===== */}
      <div
        ref={heroRef}
        className="noise-overlay relative h-[60vh] w-full overflow-hidden sm:h-[70vh]"
      >
        <motion.img
          src="/gen/campus-life.png"
          alt="Pine Hills students enjoying campus life at golden hour"
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 h-[118%] w-full object-cover will-change-transform"
        />
        {/* Navy gradient overlay bottom → top */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-transparent to-transparent" />

        {/* Centered headline */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-ivory/90"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Campus Life
          </motion.div>

          <RevealText
            as="h2"
            delay={0.1}
            className="mt-6 font-serif-display text-5xl leading-[0.95] tracking-tight text-ivory sm:text-6xl lg:text-7xl"
          >
            Life at Pine Hills
          </RevealText>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
          >
            Beyond the classroom lies a campus alive with curiosity, friendship,
            competition, and discovery — where every day becomes a memory worth
            keeping.
          </motion.p>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-ivory/55">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-5 items-start justify-center rounded-full border border-ivory/30 p-1"
          >
            <span className="h-2 w-1 rounded-full bg-gold" />
          </motion.div>
          <ArrowDown className="h-3.5 w-3.5 text-gold/60" aria-hidden="true" />
        </motion.div>
      </div>

      {/* ===== Life cards ===== */}
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        {/* Subtle radial glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72"
          style={{
            background:
              "radial-gradient(60% 100% at 50% 0%, oklch(0.74 0.135 83 / 0.1) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10">
          <SectionHeading
            light
            eyebrow="Campus Life"
            title="More than a school —"
            highlight="a way of life"
            description="From the sports field to the science fair, from the debate stage to the robotics bench — Pine Hills is built for students who want to do more, be more, and grow in every direction."
          />

          {/* 1 / 2 / 3 grid of life cards */}
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIFE_CARDS.map((card, i) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl glass p-7 shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover hover:border-gold/40"
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(80% 60% at 0% 0%, oklch(0.74 0.135 83 / 0.12), transparent 60%)",
                  }}
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    {/* Gold icon circle */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-[oklch(0.16_0.025_264)] shadow-button-gold">
                      <card.icon className="h-5 w-5" />
                    </div>
                    {/* Number badge */}
                    <span className="font-serif-display text-3xl leading-none text-ivory/15 transition-colors group-hover:text-gold/30">
                      {card.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif-display text-2xl tracking-tight text-ivory text-shadow-sm">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ivory/65">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* ===== Moments on campus carousel ===== */}
          <div className="mt-24">
            <div className="flex flex-col items-center gap-3 text-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"
              >
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70" />
                Gallery
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70" />
              </motion.div>
              <RevealText
                as="h3"
                className="font-serif-display text-4xl tracking-tight text-ivory sm:text-5xl"
              >
                Moments on campus
              </RevealText>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="max-w-xl text-base leading-relaxed text-ivory/65"
              >
                A glimpse of the everyday — captured across our halls, labs,
                fields, and stages.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-12"
            >
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent className="-ml-4 sm:-ml-6">
                  {MOMENTS.map((m, i) => (
                    <CarouselItem
                      key={m.caption}
                      className="basis-full pl-4 sm:basis-1/2 sm:pl-6 lg:basis-1/3"
                    >
                      <MomentCard moment={m} index={i} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 top-auto bottom-4 sm:left-2 sm:bottom-4 sm:top-auto" />
                <CarouselNext className="right-2 top-auto bottom-4 sm:right-2 sm:bottom-4 sm:top-auto" />
              </Carousel>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MomentCard({ moment, index }: { moment: MomentShot; index: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative h-72 overflow-hidden rounded-2xl shadow-card-3d sm:h-80"
    >
      <img
        src={moment.image}
        alt={moment.caption}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Caption overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <span className="inline-flex items-center rounded-full bg-gold/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[oklch(0.16_0.025_264)] shadow-button-gold">
          {moment.tag}
        </span>
        <p className="mt-2 font-serif-display text-lg leading-snug text-ivory text-shadow-sm">
          {moment.caption}
        </p>
      </figcaption>
    </motion.figure>
  );
}
