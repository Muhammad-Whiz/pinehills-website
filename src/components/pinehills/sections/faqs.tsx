"use client";

import { motion } from "framer-motion";
import { HelpCircle, ArrowUpRight, Mail } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/pinehills/section-heading";
import { Magnetic } from "@/components/pinehills/magnetic";

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: "What is the admission process?",
    a: "Admissions at Pine Hills follow a simple four-step journey: submit the online enquiry form, schedule a campus visit, complete the entrance assessment, and finalize enrollment with our admissions office. The entire process typically takes 7–10 working days. Our team guides families at every stage to ensure a smooth transition.",
  },
  {
    q: "What are the age and grade requirements?",
    a: "For Grade 6 entry, students should be 10–11 years old as of March 31 of the admission year. Admissions to higher grades are considered subject to seat availability and a successful academic record from the previous school. FSc (Class XI) admissions require a minimum B grade in the SSC examination.",
  },
  {
    q: "Is there an entry test?",
    a: "Yes. Applicants for Grade 6 and above sit a written entrance assessment covering English, Mathematics, and Urdu (with General Science added for senior grades). The test is benchmarked against FBISE grade-level expectations. An informal interview with the student and parents follows shortly after.",
  },
  {
    q: "What is the fee structure?",
    a: "Our fee structure is transparent and competitive, with separate slabs for Middle School, Senior School, and College. A one-time admission fee, refundable security deposit, and monthly tuition apply. Concessions are available for siblings and armed forces families. Detailed fee cards are shared with families after the entrance assessment.",
  },
  {
    q: "Do you offer scholarships?",
    a: "Yes. Pine Hills awards merit scholarships each year to top-performing applicants of the entrance test, covering up to 100% of tuition. Need-based financial aid is also available for deserving students. Scholarship applications open in February and close in April each academic year.",
  },
  {
    q: "Which boards are affiliated?",
    a: "Pine Hills is affiliated with the Federal Board of Intermediate and Secondary Education (FBISE) for SSC and HSSC, and registered with BISE Abbottabad. Our curriculum is fully aligned with both boards, and our students consistently secure top positions in FBISE Abbottabad region results.",
  },
  {
    q: "Is transport available?",
    a: "Yes. A fleet of GPS-tracked, air-conditioned buses serves Abbottabad city and surrounding areas including Havalian, Mandian, Fawara Chowk, and Nawanshehr. Routes and pickup points are confirmed at the start of each academic year based on demand.",
  },
  {
    q: "How can parents track progress?",
    a: "Parents receive real-time access to our digital portal, which displays attendance, grades, teacher remarks, fee status, and the academic calendar. Formal Parent–Teacher Meetings are held twice per term, and our faculty are reachable through dedicated communication channels for ongoing updates.",
  },
];

export function FAQs() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      {/* Subtle decorative background */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60"
        style={{
          background:
            "radial-gradient(60% 100% at 0% 0%, oklch(0.74 0.135 83 / 0.08) 0%, transparent 70%)",
        }}
      />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.04]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: sticky heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28 lg:h-fit"
          >
            <SectionHeading
              eyebrow="Admissions & More"
              title="Frequently asked"
              highlight="questions"
              description="Everything you need to know about joining Pine Hills — from admissions and fees to transport and progress tracking. Still unsure? Our admissions team is one message away."
              align="left"
            />

            {/* Support blurb */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-card-3d"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-[oklch(0.16_0.025_264)] shadow-button-gold">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif-display text-lg tracking-tight text-foreground text-shadow-sm">
                    Still have questions?
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-muted-foreground">
                    Our admissions office is open Monday to Saturday, 9:00 AM
                    to 3:00 PM. Reach out and we&apos;ll personally walk you
                    through every detail.
                  </p>
                  <Magnetic as="a" href="#contact" className="mt-4 inline-flex">
                    <span className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[13px] font-semibold text-background shadow-button transition-transform hover:-translate-y-0.5">
                      <Mail className="h-4 w-4" />
                      Contact us
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="w-full"
            >
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="group relative overflow-hidden border-border/60 px-5 transition-colors data-[state=open]:border-gold/30"
                >
                  {/* Gold left-border accent on active */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-gold to-gold-soft transition-all duration-300 group-data-[state=open]:h-[70%] group-data-[state=open]:top-1/2"
                  />
                  <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:no-underline sm:text-lg">
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif-display tracking-tight">
                        {faq.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm font-medium leading-relaxed text-muted-foreground sm:text-[15px]">
                    <span className="block pl-8">{faq.a}</span>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
