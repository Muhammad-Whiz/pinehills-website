"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  GraduationCap,
  HeartHandshake,
  FlaskConical,
  Users,
  BookOpen,
  Globe2,
  ArrowUpRight,
  Quote,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { RevealText } from "@/components/pinehills/reveal-text";
import { Magnetic } from "@/components/pinehills/magnetic";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    description:
      "A rigorous curriculum aligned with FBISE & BISE, taught by subject specialists and benchmarked against the nation's top schools.",
  },
  {
    icon: HeartHandshake,
    title: "Character & Values",
    description:
      "Islamic ethos woven through daily life — discipline, integrity, and service shape every Pine Hills graduate.",
  },
  {
    icon: FlaskConical,
    title: "World-Class Facilities",
    description:
      "25+ science and AI labs, a research-grade library, smart classrooms, and championship-grade sports grounds.",
  },
  {
    icon: Users,
    title: "Individual Attention",
    description:
      "A low 1:15 student–teacher ratio means every child is known, mentored, and pushed to their personal best.",
  },
  {
    icon: BookOpen,
    title: "Holistic Development",
    description:
      "Debate, robotics, visual arts, drama, and competitive sport — a campus designed to grow the whole child.",
  },
  {
    icon: Globe2,
    title: "Global Outlook",
    description:
      "A fully digital campus with modern learning systems, exchange opportunities, and a future-ready worldview.",
  },
];

export function WhyPineHills() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="why"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Pine Hills"
          title="An education that"
          highlight="shapes leaders"
          description="For two decades, Pine Hills has blended rigorous scholarship with deep character formation — preparing young Pakistanis to lead, serve, and thrive at home and abroad."
        />

        {/* Feature cards grid */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card-3d transition-all duration-500 hover:shadow-card-3d-hover hover:border-gold/30"
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(80% 60% at 0% 0%, oklch(0.74 0.135 83 / 0.1), transparent 60%)",
                }}
              />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-[oklch(0.16_0.025_264)] shadow-gold">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif-display text-xl tracking-tight text-foreground text-shadow-sm">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-muted-foreground">
                  {f.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision + Chairman's Message */}
        <div className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: image with parallax + floating glass quote card */}
          <div
            ref={imgRef}
            className="relative h-[460px] overflow-hidden rounded-3xl shadow-premium lg:h-[560px]"
          >
            <motion.img
              src="/campus-1.jpg"
              alt="Pine Hills students on campus"
              style={{ y }}
              className="absolute inset-0 h-[116%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent" />

            {/* Floating glass quote card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute inset-x-5 bottom-5 rounded-2xl glass-strong p-5 shadow-glass"
            >
              <Quote className="h-6 w-6 text-gold" />
              <p className="mt-2 font-serif-display text-lg italic leading-snug text-ivory">
                Where brilliant minds learn to become good hearts.
              </p>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                Pine Hills · Abbottabad
              </div>
            </motion.div>
          </div>

          {/* Right: Mission, Vision, Chairman's Message */}
          <div className="flex flex-col justify-center gap-8">
            <div>
              <RevealText
                as="h3"
                className="font-serif-display text-3xl tracking-tight text-foreground"
              >
                Our Mission
              </RevealText>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-3 text-base leading-relaxed text-muted-foreground"
              >
                To deliver a world-class, values-driven education that empowers
                every student from Grade 6 to FSc to think critically, lead
                ethically, and contribute meaningfully to Pakistan and the world.
              </motion.p>
            </div>

            <div>
              <RevealText
                as="h3"
                delay={0.1}
                className="font-serif-display text-3xl tracking-tight text-foreground"
              >
                Our Vision
              </RevealText>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-3 text-base leading-relaxed text-muted-foreground"
              >
                To be the most trusted school and college in northern Pakistan —
                a campus where brilliance is expected, character is formed, and
                futures are launched.
              </motion.p>
            </div>

            {/* Chairman's Message */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="relative rounded-2xl border border-gold/20 bg-cream/40 p-5"
            >
              <Quote className="h-7 w-7 text-gold" />
              <p className="mt-2 font-serif-display text-lg italic leading-snug text-foreground">
                We do not merely teach subjects. We cultivate minds, refine
                character, and awaken purpose — so each child leaves Pine Hills
                ready to lead a life of consequence.
              </p>
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Chairman's Message
              </div>
            </motion.div>

            <Magnetic as="a" href="#admissions" className="inline-flex w-fit">
              <span className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform">
                Begin the journey
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
