"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ImageIcon } from "lucide-react";
import { SectionHeading } from "../section-heading";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

type Cat = "Campus" | "Events" | "Sports" | "Labs" | "Graduation";

type Shot = { src: string; cat: Cat; caption: string; tall?: boolean };

const SHOTS: Shot[] = [
  { src: "/gen/hero-poster.png", cat: "Campus", caption: "Aerial view at golden hour", tall: true },
  { src: "/gen/science-lab.png", cat: "Labs", caption: "Physics & Chemistry complex" },
  { src: "/gen/library.png", cat: "Campus", caption: "The grand library" },
  { src: "/gen/graduation.png", cat: "Graduation", caption: "Class of 2024", tall: true },
  { src: "/gen/campus-life.png", cat: "Campus", caption: "Students on the pathway" },
  { src: "/gen/robotics.png", cat: "Labs", caption: "AI & Robotics lab" },
  { src: "/campus-1.jpg", cat: "Events", caption: "Annual day celebration", tall: true },
  { src: "/campus-2.webp", cat: "Campus", caption: "College of nursing wing" },
  { src: "/campus-3.webp", cat: "Events", caption: "Science fair showcase" },
  { src: "/campus-4.webp", cat: "Sports", caption: "Inter-house sports gala", tall: true },
  { src: "/campus-5.jpg", cat: "Campus", caption: "Main academic block" },
  { src: "/campus-6.png", cat: "Graduation", caption: "Convocation ceremony" },
];

const FILTERS: ("All" | Cat)[] = ["All", "Campus", "Events", "Sports", "Labs", "Graduation"];

export function Gallery() {
  const [filter, setFilter] = useState<"All" | Cat>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const shots = filter === "All" ? SHOTS : SHOTS.filter((s) => s.cat === filter);

  const open = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const next = () =>
    setLightbox((i) => (i === null ? i : (i + 1) % shots.length));
  const prev = () =>
    setLightbox((i) => (i === null ? i : (i - 1 + shots.length) % shots.length));

  return (
    <section id="gallery" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Gallery"
          title="A thousand"
          highlight="moments, one campus"
          description="Drone footage, events, labs and life — explore the Pine Hills visual archive."
          align="center"
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-cursor="link"
              className={cn(
                "relative rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors",
                filter === f
                  ? "text-navy"
                  : "text-ivory/65 hover:text-ivory"
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-gold to-gold-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </div>

        {/* Masonry */}
        <motion.div
          layout
          className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4"
        >
          <AnimatePresence>
            {shots.map((shot, i) => (
              <motion.button
                layout
                key={shot.src + shot.caption}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => open(i)}
                data-cursor="media"
                className={cn(
                  "group relative block w-full overflow-hidden rounded-2xl border border-ivory/10 shadow-card-3d",
                  shot.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                )}
              >
                { }
                <img
                  src={shot.src}
                  alt={shot.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="inline-block rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">
                    {shot.cat}
                  </span>
                  <div className="mt-1.5 font-serif-display text-base text-ivory text-shadow-sm">
                    {shot.caption}
                  </div>
                </div>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ivory/15 text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {shots.length === 0 && (
          <div className="mt-12 flex flex-col items-center gap-2 text-ivory/40">
            <ImageIcon className="h-8 w-8" />
            <p>No images in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <Dialog open={lightbox !== null} onOpenChange={(o) => !o && close()}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none [&>button]:hidden">
          <DialogTitle className="sr-only">Gallery image</DialogTitle>
          {lightbox !== null && (
            <div className="relative">
              <button
                onClick={close}
                className="absolute -top-12 right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory backdrop-blur transition hover:bg-ivory/20"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory backdrop-blur transition hover:bg-ivory/20"
                aria-label="Previous"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={next}
                className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory backdrop-blur transition hover:bg-ivory/20"
                aria-label="Next"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightbox}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden rounded-2xl"
                >
                  { }
                  <img
                    src={shots[lightbox].src}
                    alt={shots[lightbox].caption}
                    className="max-h-[80vh] w-full object-contain"
                  />
                  <div className="flex items-center justify-between rounded-b-2xl bg-navy/90 px-5 py-3 backdrop-blur">
                    <div className="font-serif-display text-ivory text-shadow-sm">
                      {shots[lightbox].caption}
                    </div>
                    <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                      {shots[lightbox].cat}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
