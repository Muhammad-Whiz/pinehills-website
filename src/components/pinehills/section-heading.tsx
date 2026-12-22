"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RevealText } from "./reveal-text";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
          className={cn(
            "inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.28em]",
            light ? "text-gold-soft" : "text-gold"
          )}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70" />
          {eyebrow}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70" />
        </motion.div>
      )}
      <RevealText
        as="h2"
        className={cn(
          "font-serif-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl tracking-tight text-shadow-md",
          light ? "text-ivory" : "text-foreground"
        )}
      >
        {title}
      </RevealText>
      {highlight && (
        <RevealText
          as="h2"
          delay={0.15}
          className={cn(
            "font-serif-display text-4xl leading-[1.05] italic sm:text-5xl lg:text-6xl tracking-tight text-gradient-gold text-shadow-gold",
            align === "center" && "block"
          )}
        >
          {highlight}
        </RevealText>
      )}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            light ? "text-ivory/70" : "text-muted-foreground",
            align === "center" ? "mx-auto" : ""
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
