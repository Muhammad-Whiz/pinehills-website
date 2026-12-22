"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play, FileText, CalendarCheck, Compass } from "lucide-react";
import { Magnetic } from "../magnetic";

const HERO_CLIPS = [
  "https://upload.wikimedia.org/wikipedia/commons/7/71/Astha_Hannas_Senior_High_School_student_in_a_marching_practice.webm",
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [videoOk, setVideoOk] = useState(true);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.28]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-navy"
    >
      {/* Cinematic background layer */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {videoOk && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/gen/hero-poster.png"
            onError={() => setVideoOk(false)}
          >
            {HERO_CLIPS.map((src) => (
              <source key={src} src={src} type="video/webm" />
            ))}
          </video>
        )}
        {!videoOk && (
          <motion.div
            className="absolute inset-0"
            animate={{ scale: [1, 1.12] }}
            transition={{ duration: 22, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          >
            { }
            <img
              src="/gen/hero-poster.png"
              alt="Pine Hills campus at golden hour"
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}
      </motion.div>

      {/* Gradient + light overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/35 to-navy/92" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 30%, oklch(0.74 0.135 83 / 0.16) 0%, transparent 65%)",
        }}
      />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06]" />

      {/* Floating particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute rounded-full bg-gold/70"
          style={{
            width: 2 + Math.random() * 3,
            height: 2 + Math.random() * 3,
            left: `${Math.random() * 100}%`,
            top: `${20 + Math.random() * 60}%`,
            filter: "blur(0.6px)",
          }}
          animate={{ y: [0, -28, 0], opacity: [0, 0.7, 0] }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating glass stat cards */}
      <FloatingCard
        className="left-[4%] top-[26%] hidden md:flex"
        delay={1.2}
        label="Board Results"
        value="98%"
        sub="FBISE 2024"
      />
      <FloatingCard
        className="right-[5%] top-[32%] hidden lg:flex"
        delay={1.5}
        label="Faculty"
        value="100+"
        sub="Expert educators"
      />
      <FloatingCard
        className="left-[8%] bottom-[16%] hidden xl:flex"
        delay={1.8}
        label="Labs"
        value="25+"
        sub="Science & AI"
      />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-ivory/90"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          Abbottabad · Pakistan · Est. 2005
        </motion.div>

        <h1 className="max-w-5xl font-serif-display text-[13vw] leading-[0.92] tracking-tight text-ivory sm:text-7xl lg:text-[5.5rem]">
          <MaskWords text="Where Future" delay={0.7} />
          <br />
          <span className="text-gradient-gold italic">
            <MaskWords text="Leaders Begin" delay={1.05} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.9 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
        >
          A premier campus nurturing brilliant minds from{" "}
          <span className="text-gold">Grade 6 through FSc</span> — where academic
          excellence meets a culture of character.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic as="a" href="#admissions">
            <span className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-gold transition-transform">
              Apply Now
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Magnetic>
          <Magnetic as="a" href="#campus">
            <span className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/15">
              <Play className="h-3.5 w-3.5 fill-current" />
              Virtual Tour
            </span>
          </Magnetic>
          <Magnetic as="a" href="#downloads">
            <span className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-ivory/80 transition-colors hover:text-ivory">
              <FileText className="h-4 w-4" />
              Prospectus
            </span>
          </Magnetic>
          <Magnetic as="a" href="#admissions">
            <span className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-ivory/80 transition-colors hover:text-ivory">
              <CalendarCheck className="h-4 w-4" />
              Book Visit
            </span>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-ivory/50">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-5 items-start justify-center rounded-full border border-ivory/30 p-1"
        >
          <span className="h-2 w-1 rounded-full bg-gold" />
        </motion.div>
        <Compass className="h-3.5 w-3.5 text-gold/60" />
      </motion.div>
    </section>
  );
}

function MaskWords({ text, delay }: { text: string; delay: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, filter: "blur(10px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              delay: delay + i * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function FloatingCard({
  className,
  label,
  value,
  sub,
  delay,
}: {
  className?: string;
  label: string;
  value: string;
  sub: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute z-10 ${className}`}
    >
      <div className="animate-float-slow glass-strong rounded-2xl p-4 shadow-glass">
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </div>
        <div className="mt-1 font-serif-display text-3xl text-ivory">{value}</div>
        <div className="text-[11px] text-ivory/60">{sub}</div>
      </div>
    </motion.div>
  );
}
