"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  FileText,
  CalendarCheck,
  Compass,
  ChevronDown,
} from "lucide-react";
import type { PageMeta, CTA } from "@/lib/site";
import { accentHex } from "@/lib/site";
import { usePageStore } from "@/lib/page-store";
import { cn } from "@/lib/utils";

const ICONS = {
  arrow: ArrowUpRight,
  play: Play,
  file: FileText,
  calendar: CalendarCheck,
  compass: Compass,
} as const;

type StatCard = { label: string; value: string; sub?: string };

export function PageHero({
  meta,
  stats,
  children,
}: {
  meta: PageMeta;
  stats?: StatCard[];
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [videoOk, setVideoOk] = useState(true);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.3]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const accent = accentHex(meta.accent);

  return (
    <section
      ref={ref}
      data-accent={meta.accent}
      className="relative h-[92svh] min-h-[600px] w-full overflow-hidden bg-navy"
    >
      {/* Cinematic background video layer (native poster fallback) */}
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
            preload="metadata"
            poster={meta.poster}
            onError={() => setVideoOk(false)}
          >
            <source src={meta.video} type="video/webm" />
          </video>
        )}
        {!videoOk && (
          <img
            src={meta.poster}
            alt={meta.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </motion.div>

      {/* Gradient overlays — accent-tinted for multi-color feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/40 to-navy/92" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/65 via-transparent to-navy/30" />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(70% 60% at 50% 28%, ${accent}28 0%, transparent 65%)`,
        }}
      />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06]" />
      {/* Atmospheric noise for depth */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />
      {/* accent glow orb */}
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: accent }}
      />

      {/* Floating particles in accent color */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{
            width: 2 + Math.random() * 3,
            height: 2 + Math.random() * 3,
            left: `${Math.random() * 100}%`,
            top: `${20 + Math.random() * 60}%`,
            background: accent,
            filter: "blur(0.6px)",
          }}
          animate={{ y: [0, -28, 0], opacity: [0, 0.75, 0] }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating glass stat cards */}
      {stats?.[0] && (
        <FloatingCard className="left-[4%] top-[24%] hidden md:flex" delay={1.2} accent={accent} {...stats[0]} />
      )}
      {stats?.[1] && (
        <FloatingCard className="right-[5%] top-[30%] hidden lg:flex" delay={1.5} accent={accent} {...stats[1]} />
      )}
      {stats?.[2] && (
        <FloatingCard className="left-[7%] bottom-[15%] hidden xl:flex" delay={1.8} accent={accent} {...stats[2]} />
      )}

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 inline-flex items-center gap-3 rounded-full glass-strong px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-ivory/90 shadow-glass"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: accent }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: accent }} />
          </span>
          {meta.eyebrow}
        </motion.div>

        <h1 className="max-w-5xl font-serif-display text-[13vw] leading-[0.92] tracking-[-0.02em] text-ivory sm:text-7xl lg:text-[5.5rem]" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.18), 0 8px 32px rgba(0,0,0,0.28), 0 20px 48px -12px rgba(0,0,0,0.35)" }}>
          <MaskWords text={meta.title} delay={0.7} />
          <br />
          <span className="italic text-shadow-gold" style={{ color: accent }}>
            <MaskWords text={meta.highlight} delay={1.05} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.9 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
        >
          {meta.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {meta.ctas.map((cta, i) => (
            <HeroCta key={i} cta={cta} accent={accent} primary={cta.variant === "primary"} />
          ))}
        </motion.div>

        {children}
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
          <span className="h-2 w-1 rounded-full" style={{ background: accent }} />
        </motion.div>
        <ChevronDown className="h-3.5 w-3.5" style={{ color: accent }} />
      </motion.div>
    </section>
  );
}

function HeroCta({ cta, accent, primary }: { cta: CTA; accent: string; primary: boolean }) {
  const navigate = usePageStore((s) => s.navigate);
  const Icon = ICONS[cta.icon ?? "arrow"];
  return (
    <button
      onClick={() => navigate(cta.to)}
      data-cursor="link"
      className={cn(
        "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5",
        primary
          ? "text-[oklch(0.16_0.025_264)] shadow-float"
          : "glass-strong text-ivory shadow-glass hover:bg-ivory/12"
      )}
      style={
        primary
          ? { background: `linear-gradient(120deg, ${accent}, ${accent}cc)` }
          : undefined
      }
    >
      {primary && (
        <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
      )}
      <span className="relative inline-flex items-center gap-2">
        {cta.icon === "play" && <Play className="h-3.5 w-3.5 fill-current" />}
        {cta.icon !== "play" && <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
        {cta.label}
      </span>
    </button>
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
  accent,
}: {
  className?: string;
  label: string;
  value: string;
  sub?: string;
  delay: number;
  accent: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={cn("absolute z-10", className)}
    >
      <div className="animate-float-slow glass-strong rounded-2xl p-4 shadow-float" style={{ boxShadow: "0 16px 40px -8px rgba(0,0,0,0.4), 0 6px 16px -4px rgba(0,0,0,0.3), 0 1px 0 0 rgba(255,255,255,0.4) inset" }}>
        <div className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
          {label}
        </div>
        <div className="mt-1 font-serif-display text-3xl font-medium text-ivory" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.15)" }}>{value}</div>
        {sub && <div className="text-[11px] font-medium text-ivory/70">{sub}</div>}
      </div>
    </motion.div>
  );
}
