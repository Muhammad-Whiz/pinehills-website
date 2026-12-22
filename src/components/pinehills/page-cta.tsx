"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { usePageStore } from "@/lib/page-store";
import { PAGES, accentHex, type PageId } from "@/lib/site";

export function PageCta({
  page,
  title,
  highlight,
  description,
  primaryLabel = "Apply Now",
  primaryTo = "apply",
  ghostLabel,
  ghostTo,
}: {
  page: PageId;
  title: string;
  highlight: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: PageId;
  ghostLabel?: string;
  ghostTo?: PageId;
}) {
  const navigate = usePageStore((s) => s.navigate);
  const accent = accentHex(PAGES[page].accent);

  return (
    <section data-accent={PAGES[page].accent} className="relative overflow-hidden bg-navy px-5 py-24 sm:py-32">
      {/* accent glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 opacity-25 blur-3xl"
        style={{ background: `radial-gradient(50% 50% at 50% 50%, ${accent}, transparent 70%)` }}
      />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-ivory"
            style={{ background: `${accent}22`, border: `1px solid ${accent}55` }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            Pine Hills · Abbottabad
          </div>
          <h2 className="font-serif-display text-4xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">
            {title}{" "}
            <span className="italic" style={{ color: accent }}>
              {highlight}
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate(primaryTo)}
              data-cursor="link"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-float transition-transform hover:-translate-y-0.5"
              style={{ background: `linear-gradient(120deg, ${accent}, ${accent}cc)` }}
            >
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
              <span className="relative inline-flex items-center gap-2">
                {primaryLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
            {ghostLabel && ghostTo && (
              <button
                onClick={() => navigate(ghostTo)}
                data-cursor="link"
                className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3.5 text-sm font-semibold text-ivory shadow-glass transition-colors hover:bg-ivory/12"
              >
                {ghostLabel}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
