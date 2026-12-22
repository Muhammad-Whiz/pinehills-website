"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Compass, MapPin, ArrowUpRight } from "lucide-react";
import { Magnetic } from "../magnetic";

export function VirtualTour() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);

  return (
    <section
      id="virtual-tour"
      ref={ref}
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy sm:min-h-[88vh]"
    >
      {/* Parallax cinematic bg */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        { }
        <img
          src="/gen/graduation.png"
          alt="Pine Hills campus"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/55 to-navy/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-ivory/85"
          >
            <Compass className="h-3.5 w-3.5 text-gold" /> Campus Experience
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-serif-display text-5xl leading-[1.02] text-ivory text-shadow-md sm:text-6xl lg:text-7xl"
          >
            Walk the campus
            <br />
            <span className="text-gradient-gold italic text-shadow-gold">from anywhere.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ivory/70 sm:text-lg"
          >
            A 360° walkthrough — drone views, classrooms, laboratories and the library.
            Experience Pine Hills before you ever set foot on campus.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic as="a" href="#campus">
              <span className="group inline-flex items-center gap-2.5 rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-navy shadow-button transition-transform hover:-translate-y-0.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-ivory transition-transform group-hover:scale-110">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                Launch Virtual Tour
              </span>
            </Magnetic>
            <Magnetic as="a" href="#contact">
              <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory shadow-button transition-all hover:-translate-y-0.5 hover:bg-ivory/10">
                <MapPin className="h-4 w-4 text-gold" /> Get Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Magnetic>
          </motion.div>

          {/* Mini feature row */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[12px] text-ivory/55"
          >
            {["360° walkthrough", "Drone campus view", "Interactive floor plan", "Google Maps"].map(
              (t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  {t}
                </span>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
