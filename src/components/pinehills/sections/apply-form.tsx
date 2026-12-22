"use client";

import { cloneElement, useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Users,
  GraduationCap,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Send,
  PartyPopper,
} from "lucide-react";
import { Input } from "@/components/ui/input";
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

const STEPS = [
  { key: "student", label: "Student", icon: User },
  { key: "guardian", label: "Guardian", icon: Users },
  { key: "academic", label: "Program", icon: GraduationCap },
  { key: "review", label: "Review", icon: CheckCircle2 },
] as const;

type FormState = {
  studentName: string;
  dob: string;
  gender: string;
  studentEmail: string;
  studentPhone: string;
  guardianName: string;
  relation: string;
  guardianPhone: string;
  guardianEmail: string;
  program: string;
  previousSchool: string;
  lastGrade: string;
  notes: string;
};

const EMPTY: FormState = {
  studentName: "",
  dob: "",
  gender: "Male",
  studentEmail: "",
  studentPhone: "",
  guardianName: "",
  relation: "Father",
  guardianPhone: "",
  guardianEmail: "",
  program: "Grade 6",
  previousSchool: "",
  lastGrade: "",
  notes: "",
};

const PROGRAMS = [
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Matric (Grade 10)",
  "FSc Pre-Medical",
  "FSc Pre-Engineering",
  "ICS (Computer Science)",
];

export function ApplyForm() {
  const page = usePageStore((s) => s.page);
  const accent = accentHex(PAGES[page].accent);
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY);

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function validate(s: number): string | null {
    if (s === 0) {
      if (!form.studentName.trim()) return "Student name is required.";
      if (!form.dob.trim()) return "Date of birth is required.";
    }
    if (s === 1) {
      if (!form.guardianName.trim()) return "Guardian name is required.";
      if (!form.guardianPhone.trim()) return "Guardian phone is required.";
    }
    if (s === 2) {
      if (!form.program.trim()) return "Please select a program.";
    }
    return null;
  }

  function next() {
    const err = validate(step);
    if (err) {
      toast({ title: "Almost there", description: err, variant: "destructive" });
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function submit() {
    const err = validate(2);
    if (err) {
      toast({ title: "Almost there", description: err, variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/apply?XTransformPort=3000", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setDone(true);
      toast({
        title: "Application received!",
        description: "Our admissions team will contact you within 48 hours.",
      });
    } catch {
      toast({
        title: "Submission failed",
        description: "Please try again or call admissions.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <section data-accent={PAGES[page].accent} className="relative bg-background px-5 py-24 sm:py-32">
      {/* accent glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[60vw] -translate-x-1/2 opacity-10 blur-3xl"
        style={{ background: accent }}
      />
      <div className="relative mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-border bg-card p-10 text-center shadow-card-3d"
            >
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-white shadow-button"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent}bb)` }}
              >
                <PartyPopper className="h-8 w-8" />
              </div>
              <h2 className="mt-6 font-serif-display text-3xl text-foreground text-shadow-md sm:text-4xl">
                Application <span className="italic" style={{ color: accent }}>received</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm font-medium leading-relaxed text-muted-foreground">
                Thank you, {form.studentName.split(" ")[0] || "student"}! Your application
                for <strong style={{ color: accent }}>{form.program}</strong> has been
                submitted. Our admissions team will reach out within 48 hours to schedule
                your entry test and interview.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button
                  onClick={() => {
                    setDone(false);
                    setStep(0);
                    setForm(EMPTY);
                  }}
                  variant="outline"
                  className="h-11"
                >
                  Submit Another
                </Button>
                <a
                  href="#home"
                  className="inline-flex h-11 items-center rounded-full px-6 text-sm font-semibold text-white"
                  style={{ background: `linear-gradient(120deg, ${accent}, ${accent}cc)` }}
                >
                  Back to Home
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-border bg-card p-7 shadow-card-3d sm:p-10"
            >
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const active = i === step;
                    const complete = i < step;
                    return (
                      <div key={s.key} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center gap-2">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all"
                            style={{
                              borderColor: active || complete ? accent : "var(--border)",
                              background: complete ? accent : active ? `${accent}1a` : "transparent",
                              color: complete ? "#fff" : active ? accent : "var(--muted-foreground)",
                            }}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <span
                            className="hidden text-[10px] font-semibold uppercase tracking-wider sm:block"
                            style={{ color: active ? accent : "var(--muted-foreground)" }}
                          >
                            {s.label}
                          </span>
                        </div>
                        {i < STEPS.length - 1 && (
                          <div className="mx-2 h-0.5 flex-1 rounded-full bg-border">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: complete ? "100%" : "0%",
                                background: accent,
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                key={step}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                  {step === 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Student Full Name *" accent={accent}>
                        <Input value={form.studentName} onChange={(e) => update("studentName", e.target.value)} placeholder="Full name" className="h-11" />
                      </Field>
                      <Field label="Date of Birth *" accent={accent}>
                        <Input type="date" value={form.dob} onChange={(e) => update("dob", e.target.value)} className="h-11" />
                      </Field>
                      <Field label="Gender" accent={accent}>
                        <Select value={form.gender} onValueChange={(v) => update("gender", v)}>
                          <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field label="Student Email" accent={accent}>
                        <Input type="email" value={form.studentEmail} onChange={(e) => update("studentEmail", e.target.value)} placeholder="student@email.com" className="h-11" />
                      </Field>
                      <Field label="Student Phone" accent={accent} className="sm:col-span-2">
                        <Input value={form.studentPhone} onChange={(e) => update("studentPhone", e.target.value)} placeholder="+92 3xx xxxxxxx" className="h-11" />
                      </Field>
                    </div>
                  )}
                  {step === 1 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Guardian Name *" accent={accent}>
                        <Input value={form.guardianName} onChange={(e) => update("guardianName", e.target.value)} placeholder="Guardian full name" className="h-11" />
                      </Field>
                      <Field label="Relationship" accent={accent}>
                        <Select value={form.relation} onValueChange={(v) => update("relation", v)}>
                          <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Father">Father</SelectItem>
                            <SelectItem value="Mother">Mother</SelectItem>
                            <SelectItem value="Guardian">Guardian</SelectItem>
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field label="Guardian Phone *" accent={accent}>
                        <Input value={form.guardianPhone} onChange={(e) => update("guardianPhone", e.target.value)} placeholder="+92 3xx xxxxxxx" className="h-11" />
                      </Field>
                      <Field label="Guardian Email" accent={accent}>
                        <Input type="email" value={form.guardianEmail} onChange={(e) => update("guardianEmail", e.target.value)} placeholder="guardian@email.com" className="h-11" />
                      </Field>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Program Applying For *" accent={accent} className="sm:col-span-2">
                        <Select value={form.program} onValueChange={(v) => update("program", v)}>
                          <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {PROGRAMS.map((p) => (
                              <SelectItem key={p} value={p}>{p}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field label="Previous School" accent={accent}>
                        <Input value={form.previousSchool} onChange={(e) => update("previousSchool", e.target.value)} placeholder="Last school attended" className="h-11" />
                      </Field>
                      <Field label="Last Grade / Result" accent={accent}>
                        <Input value={form.lastGrade} onChange={(e) => update("lastGrade", e.target.value)} placeholder="e.g. Grade 5 · 85%" className="h-11" />
                      </Field>
                      <Field label="Additional Notes" accent={accent} className="sm:col-span-2">
                        <Input value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Anything we should know?" className="h-11" />
                      </Field>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="space-y-3">
                      <h3 className="font-serif-display text-2xl text-foreground text-shadow-sm">Review your application</h3>
                      <p className="text-sm font-medium text-muted-foreground">Please confirm the details below before submitting.</p>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Summary accent={accent} label="Student" value={form.studentName} />
                        <Summary accent={accent} label="Date of Birth" value={form.dob} />
                        <Summary accent={accent} label="Gender" value={form.gender} />
                        <Summary accent={accent} label="Program" value={form.program} />
                        <Summary accent={accent} label="Guardian" value={`${form.guardianName} (${form.relation})`} />
                        <Summary accent={accent} label="Guardian Phone" value={form.guardianPhone} />
                        <Summary accent={accent} label="Previous School" value={form.previousSchool || "—"} />
                        <Summary accent={accent} label="Last Grade" value={form.lastGrade || "—"} />
                      </div>
                    </div>
                  )}
                </motion.div>

              {/* Nav */}
              <div className="mt-8 flex items-center justify-between">
                <Button
                  onClick={back}
                  disabled={step === 0}
                  variant="ghost"
                  className="gap-1"
                >
                  <ChevronLeft className="h-4 w-4" /> Back
                </Button>
                {step < STEPS.length - 1 ? (
                  <Button
                    onClick={next}
                    className="gap-1 text-[oklch(0.16_0.025_264)]"
                    style={{ background: `linear-gradient(120deg, ${accent}, ${accent}cc)` }}
                  >
                    Continue <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={submit}
                    disabled={loading}
                    className="gap-2 text-[oklch(0.16_0.025_264)]"
                    style={{ background: `linear-gradient(120deg, ${accent}, ${accent}cc)` }}
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    Submit Application
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Field({
  label,
  accent,
  children,
  className,
}: {
  label: string;
  accent: string;
  children: React.ReactElement;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={`space-y-1.5 ${className || ""}`}>
      <Label htmlFor={id}>
        {label.replace("*", "")}{" "}
        {label.includes("*") && <span style={{ color: accent }}>*</span>}
      </Label>
      {cloneElement(children, { id } as { id: string })}
    </div>
  );
}

function Summary({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3 shadow-sm">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 text-sm font-medium text-foreground">{value || "—"}</div>
    </div>
  );
}
