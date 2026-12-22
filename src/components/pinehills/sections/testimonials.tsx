"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/pinehills/section-heading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Pine Hills gave my daughter both roots and wings. She walked in shy in Grade 6 and graduated FSc with a board position and the confidence to lead. The faculty truly know each child.",
    name: "Ayesha Khan",
    role: "Parent · Grade 9",
    initials: "AK",
  },
  {
    quote:
      "The science labs here rival what I saw at university. My son fell in love with chemistry in Grade 8 and is now on the Pre-Medical track aiming for King Edward. The mentorship is exceptional.",
    name: "Dr. Imran Shah",
    role: "Parent · FSc Pre-Medical",
    initials: "IS",
  },
  {
    quote:
      "I joined Pine Hills in Grade 9 after my family moved to Abbottabad. Within a term I felt at home. The debate club, the library, the teachers — everything pushed me to grow.",
    name: "Hamza Raza",
    role: "Student · Grade 10",
    initials: "HR",
  },
  {
    quote:
      "Class of 2022. Pine Hills prepared me not just for NUST entry, but for the discipline and curiosity that engineering demands. I still call my physics teacher when I'm stuck.",
    name: "Zainab Malik",
    role: "Alumni · FSc 2022",
    initials: "ZM",
  },
  {
    quote:
      "As a working mother, the digital progress tracking and monthly reports give me complete peace of mind. I always know where my son stands and what he needs next.",
    name: "Fatima Siddiqui",
    role: "Parent · Grade 7",
    initials: "FS",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      {/* Floating decorative gold circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-16 top-24 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
        <div
          className="animate-float-slow absolute right-0 top-1/3 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="animate-float-slow absolute bottom-10 left-1/3 h-40 w-40 rounded-full bg-emerald-brand/15 blur-3xl"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Parents & Students"
          title="Voices of the"
          highlight="Pine Hills family"
          description="The truest measure of a school is the lives it shapes. Hear from the parents and alumni who trust Pine Hills with their children's futures."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 sm:-ml-6">
              {TESTIMONIALS.map((t, i) => (
                <CarouselItem
                  key={t.name}
                  className="basis-full pl-4 sm:basis-1/2 sm:pl-6 lg:basis-1/2"
                >
                  <TestimonialCard testimonial={t} index={i} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 top-auto bottom-4 sm:left-2 sm:bottom-4 sm:top-auto" />
            <CarouselNext className="right-2 top-auto bottom-4 sm:right-2 sm:bottom-4 sm:top-auto" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:shadow-card-3d-hover hover:border-gold/40 sm:p-8"
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, oklch(0.74 0.135 83 / 0.08), transparent 60%)",
        }}
      />

      <div className="relative flex flex-1 flex-col">
        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-gold text-gold"
              aria-hidden="true"
            />
          ))}
        </div>

        {/* Gold quotation mark */}
        <Quote
          className="mt-5 h-10 w-10 text-gold/80"
          aria-hidden="true"
        />

        {/* Quote */}
        <blockquote className="mt-3 flex-1 font-serif-display text-lg italic leading-relaxed text-foreground text-shadow-soft sm:text-xl">
          {testimonial.quote}
        </blockquote>

        {/* Author */}
        <div className="mt-6 flex items-center gap-3 border-t border-border/40 pt-5">
          <Avatar className="h-11 w-11 border border-gold/30">
            <AvatarFallback className="bg-gradient-to-br from-gold to-gold-soft text-sm font-semibold text-[oklch(0.18_0.03_264)]">
              {testimonial.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-serif-display text-base font-medium text-foreground text-shadow-soft">
              {testimonial.name}
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
