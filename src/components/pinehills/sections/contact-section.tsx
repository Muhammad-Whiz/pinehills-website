"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Loader2,
  MessageSquare,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { usePageStore } from "@/lib/page-store";
import { PAGES, accentHex } from "@/lib/site";

const INFO = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Pine Hills Campus, Abbottabad,\nKhyber Pakhtunkhwa, Pakistan",
    sub: "Mansehra Road, near Comsats University",
  },
  {
    icon: Phone,
    label: "Call Admissions",
    value: "+92 992 385 0000",
    sub: "Mon–Sat, 8:30 AM – 3:30 PM",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "admissions@pinehills.edu.pk",
    sub: "Replies within one working day",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Sat · 8:30 AM – 3:30 PM",
    sub: "Closed on Sundays & public holidays",
  },
];

export function ContactSection() {
  const page = usePageStore((s) => s.page);
  const accent = accentHex(PAGES[page].accent);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Admissions",
    message: "",
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({
        title: "Please complete the form",
        description: "Name, email and message are required.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/contact?XTransformPort=3000", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      toast({
        title: "Message sent",
        description: "Our admissions team will respond within one working day.",
      });
      setForm({ name: "", email: "", phone: "", subject: "Admissions", message: "" });
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section data-accent={PAGES[page].accent} className="relative bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-2xl"
        >
          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ background: `${accent}1a`, color: accent }}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Get in touch
          </div>
          <h2 className="font-serif-display text-4xl leading-[1.05] text-foreground text-shadow-md sm:text-5xl lg:text-[3.4rem]">
            We&apos;d love to{" "}
            <span className="italic" style={{ color: accent }}>
              hear from you
            </span>
          </h2>
          <p className="mt-5 text-base font-medium leading-relaxed text-muted-foreground sm:text-lg">
            Whether you&apos;re exploring admissions, scheduling a visit, or have a
            question — reach out and our team will guide you every step of the way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: info + map */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INFO.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-card-3d transition-all duration-500 hover:-translate-y-2 hover:shadow-card-3d-hover"
                >
                  <div
                    className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-button transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${accent}, ${accent}bb)` }}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {item.label}
                  </div>
                  <div className="mt-1 whitespace-pre-line text-sm font-medium leading-snug text-foreground">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{item.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="overflow-hidden rounded-3xl border border-border shadow-card-3d"
            >
              <iframe
                title="Pine Hills campus map"
                src="https://www.google.com/maps?q=Abbottabad,Pakistan&output=embed"
                className="h-72 w-full grayscale-[0.2]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-border bg-card p-7 shadow-card-3d sm:p-9"
          >
            <h3 className="font-serif-display text-2xl text-foreground text-shadow-sm">Send us a message</h3>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              Fields marked with <span style={{ color: accent }}>*</span> are required.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name <span style={{ color: accent }}>*</span></Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Ayesha Khan"
                  className="h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email <span style={{ color: accent }}>*</span></Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 3xx xxxxxxx"
                  className="h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Select
                  value={form.subject}
                  onValueChange={(v) => setForm({ ...form, subject: v })}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Admissions">Admissions Enquiry</SelectItem>
                    <SelectItem value="Visit">Schedule a Visit</SelectItem>
                    <SelectItem value="Results">Board Results</SelectItem>
                    <SelectItem value="Fees">Fees & Scholarships</SelectItem>
                    <SelectItem value="General">General Question</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              <Label htmlFor="message">Message <span style={{ color: accent }}>*</span></Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us how we can help…"
                rows={5}
                className="resize-none"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="mt-6 h-12 w-full gap-2 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-button transition-transform hover:-translate-y-0.5"
              style={{ background: `linear-gradient(120deg, ${accent}, ${accent}cc)` }}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
