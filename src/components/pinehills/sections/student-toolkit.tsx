"use client";

import { type ReactNode, useEffect, useMemo, useReducer, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeading } from "@/components/pinehills/section-heading";
import {
  Brain,
  Calculator,
  CalendarClock,
  Clock,
  GraduationCap,
  Pause,
  Percent,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/* ============================================================
   Types
   ============================================================ */
interface Course {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

interface Semester {
  id: string;
  label: string;
  gpa: number;
  credits: number;
}

interface Subject {
  id: string;
  obtained: number;
  total: number;
}

interface ToolTab {
  value: string;
  label: string;
  icon: LucideIcon;
}

/* ============================================================
   Constants
   ============================================================ */
const GRADE_POINTS: Record<string, number> = {
  "A": 4.0,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3.0,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2.0,
  "C-": 1.7,
  "D+": 1.3,
  "D": 1.0,
  "F": 0.0,
};
const GRADE_OPTIONS = Object.keys(GRADE_POINTS);

const TABS: ToolTab[] = [
  { value: "gpa", label: "GPA Calculator", icon: Calculator },
  { value: "cgpa", label: "CGPA Tracker", icon: TrendingUp },
  { value: "mdcat", label: "MDCAT Estimator", icon: Brain },
  { value: "percentage", label: "Percentage", icon: Percent },
  { value: "pomodoro", label: "Pomodoro", icon: Timer },
  { value: "countdown", label: "Countdown", icon: CalendarClock },
];

type PomoMode = "work" | "short" | "long";
const POMO_DURATIONS: Record<PomoMode, number> = {
  work: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};
const POMO_LABELS: Record<PomoMode, string> = {
  work: "Focus Session",
  short: "Short Break",
  long: "Long Break",
};

/* ============================================================
   Small helpers
   ============================================================ */
function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </span>
  );
}

function ToolCard({ children }: { children: ReactNode }) {
  return (
    <div className="bg-card rounded-3xl border border-border p-6 shadow-card-3d sm:p-8">
      {children}
    </div>
  );
}

function HeroNumber({
  value,
  suffix,
  accent = "gold",
}: {
  value: string;
  suffix?: string;
  accent?: "gold" | "emerald" | "rose" | "amber" | "sky" | "violet";
}) {
  const accentClass =
    accent === "gold"
      ? "text-gradient-gold text-shadow-gold"
      : accent === "emerald"
        ? "text-emerald-brand text-shadow-md"
        : accent === "rose"
          ? "text-rose-brand text-shadow-md"
          : accent === "amber"
            ? "text-amber-brand text-shadow-md"
            : accent === "sky"
              ? "text-sky-brand text-shadow-md"
              : "text-violet-brand text-shadow-md";
  return (
    <div className="flex items-baseline gap-2">
      <span
        className={`font-serif-display text-5xl leading-none sm:text-6xl ${accentClass}`}
      >
        {value}
      </span>
      {suffix && (
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {suffix}
        </span>
      )}
    </div>
  );
}

function StatPill({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-3 shadow-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-gold shadow-sm">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
        <div className="font-serif-display text-lg leading-none text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   A) GPA Calculator
   ============================================================ */
function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>(() => [
    { id: "c1", name: "Mathematics", credits: 3, grade: "A" },
    { id: "c2", name: "Physics", credits: 4, grade: "B+" },
    { id: "c3", name: "English", credits: 3, grade: "A-" },
  ]);

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, name: "", credits: 3, grade: "A" },
    ]);
  };

  const removeCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = (id: string, patch: Partial<Course>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const { totalCredits, totalQP, gpa } = useMemo(() => {
    let credits = 0;
    let qp = 0;
    for (const c of courses) {
      const ch = Number(c.credits) || 0;
      const points = GRADE_POINTS[c.grade] ?? 0;
      credits += ch;
      qp += ch * points;
    }
    return {
      totalCredits: credits,
      totalQP: qp,
      gpa: credits > 0 ? qp / credits : 0,
    };
  }, [courses]);

  return (
    <ToolCard>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
              Semester GPA Calculator
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Add your courses, credit hours, and letter grades. GPA updates live.
            </p>
          </div>
          <div className="rounded-2xl border border-gold/20 bg-cream/50 px-5 py-3 shadow-sm">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              Your GPA
            </div>
            <HeroNumber value={gpa.toFixed(2)} suffix="/ 4.0" accent="gold" />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <StatPill
            label="Total Credits"
            value={totalCredits.toString()}
            icon={GraduationCap}
          />
          <StatPill
            label="Quality Points"
            value={totalQP.toFixed(1)}
            icon={TrendingUp}
          />
          <StatPill
            label="Courses"
            value={courses.length.toString()}
            icon={Calculator}
          />
        </div>

        {/* Header row */}
        <div className="hidden grid-cols-[1fr_120px_140px_44px] gap-3 px-1 sm:grid">
          <FieldLabel>Course Name</FieldLabel>
          <FieldLabel>Credit Hours</FieldLabel>
          <FieldLabel>Grade</FieldLabel>
          <span />
        </div>

        {/* Course rows */}
        <div className="flex flex-col gap-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-background/50 p-3 shadow-sm sm:grid-cols-[1fr_120px_140px_44px] sm:bg-transparent sm:p-0 sm:shadow-none"
            >
              <Input
                value={course.name}
                onChange={(e) =>
                  updateCourse(course.id, { name: e.target.value })
                }
                placeholder="Course name"
                aria-label="Course name"
                className="col-span-2 sm:col-span-1"
              />
              <Input
                type="number"
                min={1}
                max={6}
                value={course.credits}
                onChange={(e) =>
                  updateCourse(course.id, {
                    credits: Math.max(
                      1,
                      Math.min(6, Number(e.target.value) || 1)
                    ),
                  })
                }
                aria-label="Credit hours"
              />
              <Select
                value={course.grade}
                onValueChange={(v) => updateCourse(course.id, { grade: v })}
              >
                <SelectTrigger aria-label="Grade" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GRADE_OPTIONS.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g} ({GRADE_POINTS[g].toFixed(1)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => removeCourse(course.id)}
                aria-label="Remove course"
                className="text-muted-foreground hover:bg-rose-brand/10 hover:text-rose-brand"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          onClick={addCourse}
          className="border-dashed border-gold/40 text-foreground hover:border-gold hover:bg-cream/60 hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
          Add Course
        </Button>
      </div>
    </ToolCard>
  );
}

/* ============================================================
   B) CGPA Tracker
   ============================================================ */
function CgpaTracker() {
  const [semesters, setSemesters] = useState<Semester[]>(() => [
    { id: "s1", label: "Semester 1", gpa: 3.7, credits: 16 },
    { id: "s2", label: "Semester 2", gpa: 3.4, credits: 18 },
  ]);

  const addSemester = () => {
    setSemesters((prev) => [
      ...prev,
      {
        id: `s-${Date.now()}`,
        label: `Semester ${prev.length + 1}`,
        gpa: 3.0,
        credits: 16,
      },
    ]);
  };

  const removeSemester = (id: string) => {
    setSemesters((prev) => prev.filter((s) => s.id !== id));
  };

  const updateSemester = (id: string, patch: Partial<Semester>) => {
    setSemesters((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };

  const { totalCredits, cgpa } = useMemo(() => {
    let credits = 0;
    let weighted = 0;
    for (const s of semesters) {
      const ch = Number(s.credits) || 0;
      const g = Number(s.gpa) || 0;
      credits += ch;
      weighted += ch * g;
    }
    return {
      totalCredits: credits,
      cgpa: credits > 0 ? weighted / credits : 0,
    };
  }, [semesters]);

  return (
    <ToolCard>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
              CGPA Tracker
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Track your cumulative GPA across every semester at Pine Hills.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-brand/20 bg-emerald-brand/5 px-5 py-3 shadow-sm">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-brand">
              Your CGPA
            </div>
            <HeroNumber
              value={cgpa.toFixed(2)}
              suffix="/ 4.0"
              accent="emerald"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <StatPill
            label="Total Credits"
            value={totalCredits.toString()}
            icon={GraduationCap}
          />
          <StatPill
            label="Semesters"
            value={semesters.length.toString()}
            icon={TrendingUp}
          />
        </div>

        <div className="hidden grid-cols-[1fr_140px_140px_44px] gap-3 px-1 sm:grid">
          <FieldLabel>Semester</FieldLabel>
          <FieldLabel>GPA (0–4)</FieldLabel>
          <FieldLabel>Credits</FieldLabel>
          <span />
        </div>

        <div className="flex flex-col gap-3">
          {semesters.map((sem) => (
            <div
              key={sem.id}
              className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-background/50 p-3 shadow-sm sm:grid-cols-[1fr_140px_140px_44px] sm:bg-transparent sm:p-0 sm:shadow-none"
            >
              <Input
                value={sem.label}
                onChange={(e) =>
                  updateSemester(sem.id, { label: e.target.value })
                }
                placeholder="Semester label"
                aria-label="Semester label"
                className="col-span-2 sm:col-span-1"
              />
              <Input
                type="number"
                min={0}
                max={4}
                step={0.01}
                value={sem.gpa}
                onChange={(e) =>
                  updateSemester(sem.id, {
                    gpa: Math.max(
                      0,
                      Math.min(4, Number(e.target.value) || 0)
                    ),
                  })
                }
                aria-label="Semester GPA"
              />
              <Input
                type="number"
                min={1}
                max={25}
                value={sem.credits}
                onChange={(e) =>
                  updateSemester(sem.id, {
                    credits: Math.max(
                      1,
                      Math.min(25, Number(e.target.value) || 1)
                    ),
                  })
                }
                aria-label="Semester credits"
              />
              <Button
                size="icon"
                variant="ghost"
                onClick={() => removeSemester(sem.id)}
                aria-label="Remove semester"
                className="text-muted-foreground hover:bg-rose-brand/10 hover:text-rose-brand"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          onClick={addSemester}
          className="border-dashed border-emerald-brand/40 text-foreground hover:border-emerald-brand hover:bg-emerald-brand/5 hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
          Add Semester
        </Button>
      </div>
    </ToolCard>
  );
}

/* ============================================================
   C) MDCAT Score Estimator
   ============================================================ */
interface MdcatInput {
  key: string;
  label: string;
  max: number;
}

const MDCAT_INPUTS: MdcatInput[] = [
  { key: "biology", label: "Biology", max: 80 },
  { key: "chemistry", label: "Chemistry", max: 60 },
  { key: "physics", label: "Physics", max: 40 },
  { key: "english", label: "English", max: 15 },
  { key: "reasoning", label: "Logical Reasoning", max: 15 },
];

const MDCAT_TOTAL = 210;

function MdcatEstimator() {
  const [scores, setScores] = useState<Record<string, number>>({
    biology: 68,
    chemistry: 50,
    physics: 34,
    english: 12,
    reasoning: 13,
  });

  const updateScore = (key: string, value: number, max: number) => {
    setScores((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(max, value || 0)),
    }));
  };

  const { total, percentage } = useMemo(() => {
    const t = MDCAT_INPUTS.reduce(
      (sum, input) => sum + (scores[input.key] ?? 0),
      0
    );
    return {
      total: t,
      percentage: (t / MDCAT_TOTAL) * 100,
    };
  }, [scores]);

  const verdict = useMemo(() => {
    if (percentage >= 90)
      return {
        label: "Excellent",
        accent: "emerald" as const,
        bg: "bg-emerald-brand/10",
        ring: "ring-emerald-brand/30",
        text: "text-emerald-brand",
      };
    if (percentage >= 75)
      return {
        label: "Strong",
        accent: "gold" as const,
        bg: "bg-gold/10",
        ring: "ring-gold/30",
        text: "text-gold",
      };
    if (percentage >= 60)
      return {
        label: "On Track",
        accent: "amber" as const,
        bg: "bg-amber-brand/10",
        ring: "ring-amber-brand/30",
        text: "text-amber-brand",
      };
    return {
      label: "Needs Work",
      accent: "rose" as const,
      bg: "bg-rose-brand/10",
      ring: "ring-rose-brand/30",
      text: "text-rose-brand",
    };
  }, [percentage]);

  return (
    <ToolCard>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
              MDCAT Score Estimator
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Pakistan MDCAT format · 210 marks total. Enter your expected scores.
            </p>
          </div>
          <div
            className={`rounded-2xl px-5 py-3 shadow-sm ring-1 ${verdict.bg} ${verdict.ring}`}
          >
            <div
              className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${verdict.text}`}
            >
              {verdict.label}
            </div>
            <HeroNumber
              value={percentage.toFixed(1)}
              suffix="%"
              accent={verdict.accent}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MDCAT_INPUTS.map((input) => {
            const value = scores[input.key] ?? 0;
            const ratio = value / input.max;
            const barColor =
              ratio >= 0.85
                ? "bg-emerald-brand"
                : ratio >= 0.7
                  ? "bg-gold"
                  : ratio >= 0.5
                    ? "bg-amber-brand"
                    : "bg-rose-brand";
            return (
              <div
                key={input.key}
                className="rounded-2xl border border-border bg-background/50 p-4 shadow-sm"
              >
                <div className="flex items-baseline justify-between">
                  <FieldLabel>{input.label}</FieldLabel>
                  <span className="text-[10px] font-medium text-muted-foreground">
                    out of {input.max}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Input
                    type="number"
                    min={0}
                    max={input.max}
                    value={value}
                    onChange={(e) =>
                      updateScore(
                        input.key,
                        Number(e.target.value),
                        input.max
                      )
                    }
                    aria-label={input.label}
                    className="font-serif-display text-lg"
                  />
                  <span className="font-serif-display text-lg text-muted-foreground">
                    / {input.max}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all ${barColor}`}
                    style={{ width: `${ratio * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-cream/40 p-4 shadow-sm">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Estimated MDCAT Score
            </div>
            <div className="font-serif-display text-3xl text-foreground text-shadow-md">
              {total}{" "}
              <span className="text-lg text-muted-foreground">/ {MDCAT_TOTAL}</span>
            </div>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Final aggregate includes FSc + Matric — this is MDCAT portion only.
          </p>
        </div>
      </div>
    </ToolCard>
  );
}

/* ============================================================
   D) Percentage Calculator
   ============================================================ */
function getPercentageVerdict(pct: number): {
  label: string;
  accent: "gold" | "emerald" | "rose" | "amber" | "sky" | "violet";
  bg: string;
  ring: string;
  text: string;
} {
  if (pct >= 90)
    return {
      label: "Distinction",
      accent: "gold",
      bg: "bg-gold/10",
      ring: "ring-gold/30",
      text: "text-gold",
    };
  if (pct >= 80)
    return {
      label: "Grade A",
      accent: "emerald",
      bg: "bg-emerald-brand/10",
      ring: "ring-emerald-brand/30",
      text: "text-emerald-brand",
    };
  if (pct >= 70)
    return {
      label: "Grade B",
      accent: "sky",
      bg: "bg-sky-brand/10",
      ring: "ring-sky-brand/30",
      text: "text-sky-brand",
    };
  if (pct >= 60)
    return {
      label: "Grade C",
      accent: "violet",
      bg: "bg-violet-brand/10",
      ring: "ring-violet-brand/30",
      text: "text-violet-brand",
    };
  if (pct >= 40)
    return {
      label: "Pass",
      accent: "amber",
      bg: "bg-amber-brand/10",
      ring: "ring-amber-brand/30",
      text: "text-amber-brand",
    };
  return {
    label: "Fail",
    accent: "rose",
    bg: "bg-rose-brand/10",
    ring: "ring-rose-brand/30",
    text: "text-rose-brand",
  };
}

function PercentageCalculator() {
  const [mode, setMode] = useState<"single" | "multi">("single");

  // Single mode
  const [obtained, setObtained] = useState(85);
  const [total, setTotal] = useState(100);

  // Multi mode
  const [subjects, setSubjects] = useState<Subject[]>(() => [
    { id: "sub1", obtained: 85, total: 100 },
    { id: "sub2", obtained: 78, total: 100 },
    { id: "sub3", obtained: 92, total: 100 },
  ]);

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      { id: `sub-${Date.now()}`, obtained: 0, total: 100 },
    ]);
  };
  const removeSubject = (id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };
  const updateSubject = (id: string, patch: Partial<Subject>) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };

  const { percentage, obtainedTotal, maxTotal } = useMemo(() => {
    if (mode === "single") {
      const t = Number(total) || 0;
      const o = Number(obtained) || 0;
      return {
        percentage: t > 0 ? (o / t) * 100 : 0,
        obtainedTotal: o,
        maxTotal: t,
      };
    }
    let o = 0;
    let t = 0;
    for (const s of subjects) {
      o += Number(s.obtained) || 0;
      t += Number(s.total) || 0;
    }
    return {
      percentage: t > 0 ? (o / t) * 100 : 0,
      obtainedTotal: o,
      maxTotal: t,
    };
  }, [mode, obtained, total, subjects]);

  const verdict = getPercentageVerdict(percentage);

  return (
    <ToolCard>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
              Percentage Calculator
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Single subject or multi-subject overall percentage — with grade verdict.
            </p>
          </div>
          <div
            className={`rounded-2xl px-5 py-3 shadow-sm ring-1 ${verdict.bg} ${verdict.ring}`}
          >
            <div
              className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${verdict.text}`}
            >
              {verdict.label}
            </div>
            <HeroNumber
              value={percentage.toFixed(2)}
              suffix="%"
              accent={verdict.accent}
            />
          </div>
        </div>

        {/* Mode toggle */}
        <div className="inline-flex w-full gap-1 rounded-2xl border border-border bg-muted/60 p-1 shadow-sm sm:w-auto">
          <button
            type="button"
            onClick={() => setMode("single")}
            className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all sm:flex-none ${
              mode === "single"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Single Subject
          </button>
          <button
            type="button"
            onClick={() => setMode("multi")}
            className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all sm:flex-none ${
              mode === "multi"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Multi-Subject
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {mode === "single" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-background/50 p-4 shadow-sm">
                  <div className="flex items-baseline justify-between">
                    <FieldLabel>Obtained Marks</FieldLabel>
                  </div>
                  <Input
                    type="number"
                    min={0}
                    value={obtained}
                    onChange={(e) =>
                      setObtained(Math.max(0, Number(e.target.value) || 0))
                    }
                    aria-label="Obtained marks"
                    className="mt-2 font-serif-display text-lg"
                  />
                </div>
                <div className="rounded-2xl border border-border bg-background/50 p-4 shadow-sm">
                  <div className="flex items-baseline justify-between">
                    <FieldLabel>Total Marks</FieldLabel>
                  </div>
                  <Input
                    type="number"
                    min={1}
                    value={total}
                    onChange={(e) =>
                      setTotal(Math.max(1, Number(e.target.value) || 1))
                    }
                    aria-label="Total marks"
                    className="mt-2 font-serif-display text-lg"
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="hidden grid-cols-[1fr_1fr_44px] gap-3 px-1 sm:grid">
                  <FieldLabel>Obtained</FieldLabel>
                  <FieldLabel>Total</FieldLabel>
                  <span />
                </div>
                {subjects.map((s) => (
                  <div
                    key={s.id}
                    className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-background/50 p-3 shadow-sm sm:grid-cols-[1fr_1fr_44px]"
                  >
                    <Input
                      type="number"
                      min={0}
                      value={s.obtained}
                      onChange={(e) =>
                        updateSubject(s.id, {
                          obtained: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      aria-label="Obtained marks"
                    />
                    <Input
                      type="number"
                      min={1}
                      value={s.total}
                      onChange={(e) =>
                        updateSubject(s.id, {
                          total: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      aria-label="Total marks"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => removeSubject(s.id)}
                      aria-label="Remove subject"
                      className="text-muted-foreground hover:bg-rose-brand/10 hover:text-rose-brand"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={addSubject}
                  className="border-dashed border-gold/40 text-foreground hover:border-gold hover:bg-cream/60 hover:text-foreground"
                >
                  <Plus className="h-4 w-4" />
                  Add Subject
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-cream/40 p-4 shadow-sm">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Total Marks
            </div>
            <div className="font-serif-display text-2xl text-foreground text-shadow-md">
              {obtainedTotal}{" "}
              <span className="text-base text-muted-foreground">
                / {maxTotal}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Overall
            </div>
            <div className="font-serif-display text-2xl text-gradient-gold">
              {percentage.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    </ToolCard>
  );
}

/* ============================================================
   E) Pomodoro Study Timer
   ============================================================ */
interface PomoState {
  mode: PomoMode;
  secondsRemaining: number;
  isRunning: boolean;
  sessionCount: number;
}

type PomoAction =
  | { type: "TICK" }
  | { type: "TOGGLE" }
  | { type: "RESET" }
  | { type: "SWITCH_MODE"; mode: PomoMode };

function pomoReducer(state: PomoState, action: PomoAction): PomoState {
  switch (action.type) {
    case "TICK": {
      if (!state.isRunning) return state;
      if (state.secondsRemaining > 1) {
        return { ...state, secondsRemaining: state.secondsRemaining - 1 };
      }
      // Reached zero — transition
      if (state.mode === "work") {
        const newCount = state.sessionCount + 1;
        const nextMode: PomoMode = newCount % 4 === 0 ? "long" : "short";
        return {
          ...state,
          secondsRemaining: POMO_DURATIONS[nextMode],
          mode: nextMode,
          sessionCount: newCount,
          isRunning: false,
        };
      }
      return {
        ...state,
        secondsRemaining: POMO_DURATIONS.work,
        mode: "work",
        isRunning: false,
      };
    }
    case "TOGGLE":
      return { ...state, isRunning: !state.isRunning };
    case "RESET":
      return {
        ...state,
        secondsRemaining: POMO_DURATIONS[state.mode],
        isRunning: false,
      };
    case "SWITCH_MODE":
      return {
        ...state,
        mode: action.mode,
        secondsRemaining: POMO_DURATIONS[action.mode],
        isRunning: false,
      };
    default:
      return state;
  }
}

function PomodoroTimer() {
  const [state, dispatch] = useReducer(pomoReducer, {
    mode: "work",
    secondsRemaining: POMO_DURATIONS.work,
    isRunning: false,
    sessionCount: 0,
  });

  const { mode, secondsRemaining, isRunning, sessionCount } = state;

  // Tick effect — runs a 1s interval while running. Dispatches a single
  // TICK action per second; the reducer handles the "reached zero"
  // transition (mode switch + session increment + stop) atomically.
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const switchMode = (newMode: PomoMode) => {
    dispatch({ type: "SWITCH_MODE", mode: newMode });
  };

  const reset = () => {
    dispatch({ type: "RESET" });
  };

  const mm = Math.floor(secondsRemaining / 60)
    .toString()
    .padStart(2, "0");
  const ss = (secondsRemaining % 60).toString().padStart(2, "0");

  const modeAccent: Record<PomoMode, { ring: string; text: string; bg: string }> =
    {
      work: {
        ring: "ring-gold/30",
        text: "text-gold",
        bg: "from-gold/15 via-cream/40 to-transparent",
      },
      short: {
        ring: "ring-emerald-brand/30",
        text: "text-emerald-brand",
        bg: "from-emerald-brand/15 via-cream/40 to-transparent",
      },
      long: {
        ring: "ring-sky-brand/30",
        text: "text-sky-brand",
        bg: "from-sky-brand/15 via-cream/40 to-transparent",
      },
    };

  const progress = 1 - secondsRemaining / POMO_DURATIONS[mode];

  return (
    <ToolCard>
      <div className="flex flex-col items-center gap-6">
        <div className="text-center">
          <h3 className="font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
            Pomodoro Study Timer
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Focus for 25 minutes, break for 5. Stay sharp.
          </p>
        </div>

        {/* Mode toggle */}
        <div className="inline-flex w-full gap-1 rounded-2xl border border-border bg-muted/60 p-1 shadow-sm sm:w-auto">
          {(Object.keys(POMO_DURATIONS) as PomoMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`flex-1 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all sm:flex-none ${
                mode === m
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {POMO_LABELS[m]}
            </button>
          ))}
        </div>

        {/* Big timer display */}
        <div
          className={`relative flex w-full max-w-md flex-col items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-b ${modeAccent[mode].bg} p-8 shadow-card-3d ring-1 ${modeAccent[mode].ring}`}
        >
          {/* Progress ring bar at top */}
          <div className="absolute inset-x-0 top-0 h-1 bg-muted/40">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${
                mode === "work"
                  ? "bg-gold"
                  : mode === "short"
                    ? "bg-emerald-brand"
                    : "bg-sky-brand"
              }`}
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <Clock className={`h-3 w-3 ${modeAccent[mode].text}`} />
            {POMO_LABELS[mode]}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ scale: 1.1, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-display text-7xl leading-none tracking-tight text-foreground text-shadow-md sm:text-8xl"
            >
              {mm}
              <span className={modeAccent[mode].text}>:</span>
              {ss}
            </motion.div>
          </AnimatePresence>

          <div className="inline-flex items-center gap-2 rounded-full bg-background/70 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="text-base">🍅</span>
            Sessions: <span className="font-semibold text-foreground">{sessionCount}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => dispatch({ type: "TOGGLE" })}
            size="lg"
            className="gap-2 rounded-full bg-foreground px-8 text-background shadow-button hover:bg-foreground/90"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Start
              </>
            )}
          </Button>
          <Button
            onClick={reset}
            size="lg"
            variant="outline"
            className="gap-2 rounded-full px-6"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
      </div>
    </ToolCard>
  );
}

/* ============================================================
   F) Exam Countdown
   ============================================================ */
function ExamCountdown() {
  const [examName, setExamName] = useState("MDCAT 2025");
  const [targetDate, setTargetDate] = useState<string>("");
  const [now, setNow] = useState<number>(() => Date.now());

  // Default date = ~60 days from now (client-only to avoid SSR drift).
  // Deferred via setTimeout so we don't call setState synchronously in the
  // effect body — the seed runs once, on the next microtask after mount.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setTargetDate((prev) => {
        if (prev) return prev;
        const d = new Date();
        d.setDate(d.getDate() + 60);
        return d.toISOString().slice(0, 10);
      });
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  // Tick every second
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const targetMs = targetDate
    ? new Date(`${targetDate}T23:59:59`).getTime()
    : 0;
  const remaining = Math.max(0, targetMs - now);
  const isPassed = targetMs > 0 && remaining === 0;

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remaining / (1000 * 60)) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  const blocks: { label: string; value: number; accent: string }[] = [
    { label: "Days", value: days, accent: "text-gold" },
    { label: "Hours", value: hours, accent: "text-emerald-brand" },
    { label: "Minutes", value: minutes, accent: "text-sky-brand" },
    { label: "Seconds", value: seconds, accent: "text-rose-brand" },
  ];

  return (
    <ToolCard>
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-serif-display text-2xl tracking-tight text-foreground text-shadow-sm sm:text-3xl">
            Exam Countdown
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Set your exam date — watch the clock tick down to the second.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background/50 p-4 shadow-sm">
            <FieldLabel>Exam Name</FieldLabel>
            <Input
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="e.g. MDCAT 2025"
              aria-label="Exam name"
              className="mt-2 font-serif-display text-lg"
            />
          </div>
          <div className="rounded-2xl border border-border bg-background/50 p-4 shadow-sm">
            <FieldLabel>Target Date</FieldLabel>
            <Input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              aria-label="Target date"
              className="mt-2 font-serif-display text-lg"
            />
          </div>
        </div>

        {isPassed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-emerald-brand/30 bg-gradient-to-b from-emerald-brand/10 via-cream/40 to-transparent p-10 text-center shadow-card-3d"
          >
            <GraduationCap className="mx-auto h-12 w-12 text-emerald-brand" />
            <div className="mt-4 font-serif-display text-3xl text-foreground text-shadow-sm sm:text-4xl">
              Exam day has arrived!
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              All the best, {examName || "student"} — you&apos;ve got this.
            </p>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {blocks.map((b) => (
                <div
                  key={b.label}
                  className="flex flex-col items-center gap-1 rounded-3xl border border-border bg-gradient-to-b from-background to-cream/40 p-5 shadow-card-3d"
                >
                  <div
                    className={`font-serif-display text-4xl leading-none sm:text-5xl ${b.accent} ${b.accent === "text-gold" ? "text-shadow-gold" : "text-shadow-md"}`}
                  >
                    {b.value.toString().padStart(2, "0")}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {b.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center text-sm text-muted-foreground">
              Time remaining until{" "}
              <span className="font-semibold text-foreground">
                {examName || "your exam"}
              </span>
            </div>
          </>
        )}
      </div>
    </ToolCard>
  );
}

/* ============================================================
   Main component
   ============================================================ */
export function StudentToolkit() {
  const [activeTab, setActiveTab] = useState<string>("gpa");

  return (
    <section
      id="toolkit"
      className="relative overflow-hidden bg-background py-24 sm:py-32"
    >
      {/* Soft top radial glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-radial-fade opacity-70" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Student Toolkit"
          title="Free tools that make"
          highlight="studying easier"
          description="Real, working calculators and study tools — no sign-ups, no downloads, no cost. Built for Pine Hills students and free for everyone."
        />

        <div className="mt-14">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="flex h-auto w-full gap-1 overflow-x-auto rounded-2xl border border-border bg-muted/60 p-1.5 shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-fit">
              {TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="flex-shrink-0 gap-2 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] data-[state=active]:bg-background data-[state=active]:shadow-sm sm:text-sm"
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activeTab === "gpa" && <GpaCalculator />}
                  {activeTab === "cgpa" && <CgpaTracker />}
                  {activeTab === "mdcat" && <MdcatEstimator />}
                  {activeTab === "percentage" && <PercentageCalculator />}
                  {activeTab === "pomodoro" && <PomodoroTimer />}
                  {activeTab === "countdown" && <ExamCountdown />}
                </motion.div>
              </AnimatePresence>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
