"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUp,
  Send,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { Magnetic } from "../magnetic";
import { motion } from "framer-motion";

const COLS = [
  {
    title: "Academics",
    links: ["Grade 6–8", "Grade 9", "Matric", "FSc Pre-Medical", "FSc Pre-Engineering", "Computer Science"],
    href: "#academics",
  },
  {
    title: "Admissions",
    links: ["Admission Process", "Fee Structure", "Scholarships", "Entry Test", "Apply Online", "Schedule Visit"],
    href: "#admissions",
  },
  {
    title: "Campus",
    links: ["Facilities", "Faculty", "Campus Life", "Gallery", "Virtual Tour", "News & Events"],
    href: "#campus",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-navy text-ivory">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, oklch(0.74 0.135 83 / 0.12) 0%, transparent 60%)",
        }}
      />

      {/* Final CTA band */}
      <div className="relative border-b border-ivory/8">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex flex-col items-center text-center">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl font-serif-display text-4xl leading-[1.05] text-ivory text-shadow-md sm:text-6xl lg:text-7xl"
            >
              Begin your
              <span className="text-gradient-gold italic text-shadow-gold"> Pine Hills </span>
              journey today.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 max-w-xl text-base font-medium text-ivory/65"
            >
              Admissions open for 2025–26. Secure your child&apos;s place among the
              next generation of leaders.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3"
            >
              <Magnetic as="a" href="#admissions">
                <span className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-button-gold transition-transform hover:-translate-y-0.5">
                  Apply Now
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Magnetic>
              <Magnetic as="a" href="#results">
                <span className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-6 py-3.5 text-sm font-semibold text-ivory shadow-button transition-all hover:-translate-y-0.5 hover:bg-ivory/10">
                  Check Board Results
                </span>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12">
                <Image
                  src="/pinehills-logo.png"
                  alt="Pine Hills"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="leading-none">
                <div className="font-serif-display text-2xl text-shadow-sm">
                  Pine <span className="text-gradient-gold">Hills</span>
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.32em] text-ivory/45">
                  Abbottabad · Pakistan
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-ivory/55">
              A premier educational institution nurturing future leaders from Grade 6
              through FSc — where academic excellence meets a culture of character.
            </p>

            {/* Newsletter */}
            <form onSubmit={subscribe} className="mt-7 max-w-sm">
              <label className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                Newsletter
              </label>
              <div className="mt-2.5 flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/[0.04] p-1.5 pl-4 transition focus-within:border-gold/40">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="h-9 flex-1 bg-transparent text-[13px] text-ivory placeholder:text-ivory/35 outline-none"
                />
                <button
                  type="submit"
                  data-cursor="link"
                  className="flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-br from-gold to-gold-soft px-4 text-[12px] font-semibold text-[oklch(0.16_0.025_264)] shadow-button-gold"
                >
                  {sent ? "Subscribed" : "Subscribe"}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {sent && (
                <p className="mt-2 text-[12px] text-emerald-brand">
                  Thank you — you&apos;re on the list.
                </p>
              )}
            </form>

            {/* Social */}
            <div className="mt-7 flex items-center gap-2">
              {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  data-cursor="link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/12 text-ivory/60 transition-all hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href={col.href}
                      data-cursor="link"
                      className="group flex items-center gap-1.5 text-[13.5px] text-ivory/60 transition-colors hover:text-ivory"
                    >
                      <span className="h-1 w-0 rounded-full bg-gold transition-all duration-300 group-hover:w-2" />
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + map */}
        <div className="mt-14 grid gap-6 lg:grid-2 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid gap-4 rounded-3xl border border-ivory/10 bg-ivory/[0.03] p-6 shadow-card-3d sm:grid-cols-2 lg:grid-cols-1">
            <ContactItem
              icon={<MapPin className="h-4 w-4" />}
              label="Visit"
              value="Pine Hills Campus, Abbottabad, Khyber Pakhtunkhwa, Pakistan"
            />
            <ContactItem
              icon={<Phone className="h-4 w-4" />}
              label="Admissions"
              value="+92 992 330 0000"
              href="tel:+929923300000"
            />
            <ContactItem
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value="admissions@pinehills.edu.pk"
              href="mailto:admissions@pinehills.edu.pk"
            />
            <ContactItem
              icon={<MessageCircle className="h-4 w-4" />}
              label="WhatsApp"
              value="+92 300 0000000"
              href="https://wa.me/923000000000"
            />
          </div>

          {/* Themed map */}
          <div className="relative overflow-hidden rounded-3xl border border-ivory/10 shadow-card-3d">
            <iframe
              title="Pine Hills location"
              src="https://www.google.com/maps?q=Abbottabad,Khyber+Pakhtunkhwa,Pakistan&z=13&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full grayscale-[0.4] invert-[0.92] hue-rotate-180 contrast-[0.9]"
              style={{ border: 0 }}
            />
            <div className="pointer-events-none absolute inset-0 bg-navy/20 mix-blend-multiply" />
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full glass px-3 py-1.5 text-[11px] text-ivory/85">
              <MapPin className="h-3.5 w-3.5 text-gold" /> Pine Hills · Abbottabad
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-ivory/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
          <p className="text-[12.5px] text-ivory/45">
            © {new Date().getFullYear()} Pine Hills, Abbottabad. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[12.5px] text-ivory/45">
            <a href="#contact" data-cursor="link" className="transition-colors hover:text-ivory/80">
              Privacy
            </a>
            <a href="#contact" data-cursor="link" className="transition-colors hover:text-ivory/80">
              Terms
            </a>
            <a href="#contact" data-cursor="link" className="transition-colors hover:text-ivory/80">
              Sitemap
            </a>
          </div>
          <a
            href="#top"
            data-cursor="link"
            className="flex items-center gap-2 text-[12.5px] text-ivory/55 transition-colors hover:text-gold"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ivory/15">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
        {icon}
      </span>
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">{label}</div>
        <div className="mt-0.5 text-[13.5px] text-ivory/85">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} data-cursor="link" className="block transition-opacity hover:opacity-80">
      {inner}
    </a>
  ) : (
    inner
  );
}
