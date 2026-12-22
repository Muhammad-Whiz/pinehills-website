"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ExternalLink,
  ShieldCheck,
  Loader2,
  Building2,
  GraduationCap,
  Info,
  Award,
} from "lucide-react";
import { SectionHeading } from "../section-heading";
import { Magnetic } from "../magnetic";
import { cn } from "@/lib/utils";

type Board = {
  key: string;
  name: string;
  short: string;
  home: string;
  desc: string;
};

const BOARDS: Board[] = [
  {
    key: "fbise",
    name: "Federal Board of Intermediate & Secondary Education",
    short: "FBISE",
    home: "fbise.edu.pk",
    desc: "Federal Board · Islamabad",
  },
  {
    key: "abbottabad",
    name: "BISE Abbottabad",
    short: "BISE ATD",
    home: "biseatd.edu.pk",
    desc: "Khyber Pakhtunkhwa",
  },
  {
    key: "peshawar",
    name: "BISE Peshawar",
    short: "BISE PSR",
    home: "bisep.edu.pk",
    desc: "Khyber Pakhtunkhwa",
  },
  {
    key: "mardan",
    name: "BISE Mardan",
    short: "BISE MDN",
    home: "bisemdn.edu.pk",
    desc: "Khyber Pakhtunkhwa",
  },
];

const YEARS = ["2025", "2024", "2023", "2022", "2021", "2020"];

const TOPPERS = [
  { name: "Ayesha Khan", board: "FBISE", year: "2024", position: "A1", group: "FSc Pre-Medical" },
  { name: "Hamza Ali", board: "BISE Abbottabad", year: "2024", position: "Top 10", group: "Matric Science" },
  { name: "Fatima Noor", board: "FBISE", year: "2024", position: "A1", group: "FSc Pre-Engineering" },
  { name: "Bilal Ahmed", board: "BISE Peshawar", year: "2023", position: "Top 20", group: "FSc CS" },
];

type Result =
  | { ok: true; board: string; rollNumber: string; year: string; url: string; home: string; note: string }
  | { ok: false; message: string };

export function BoardResults() {
  const [board, setBoard] = useState("fbise");
  const [roll, setRoll] = useState("");
  const [year, setYear] = useState("2024");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roll.trim()) {
      setResult({ ok: false, message: "Please enter your roll number." });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/board-results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ board, rollNumber: roll, year }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setResult({ ok: false, message: data.message || "Could not process your request." });
      } else {
        const { ok, board: b, rollNumber, year: y, url, home, note } = data;
        setResult({ ok: true, board: b, rollNumber, year: y, url, home, note });
      }
    } catch {
      setResult({ ok: false, message: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="results" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 0%, oklch(0.6 0.12 162 / 0.12) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Board Results Center"
          title="Official results,"
          highlight="verified & instant"
          description="Search results across FBISE and the Boards of Intermediate & Secondary Education. Because Pakistani boards do not expose a public data API, we redirect you to the official, verified result portal."
          align="center"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* Search card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong rounded-3xl p-6 sm:p-8 shadow-card-3d"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Search className="h-4 w-4" />
              </span>
              <h3 className="font-serif-display text-2xl text-ivory">Find your result</h3>
            </div>

            <form onSubmit={submit} className="space-y-6">
              {/* Board selector */}
              <div>
                <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory/55">
                  Select Board
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {BOARDS.map((b) => (
                    <button
                      type="button"
                      key={b.key}
                      onClick={() => setBoard(b.key)}
                      data-cursor="link"
                      className={cn(
                        "group relative overflow-hidden rounded-xl border p-3 text-left transition-all",
                        board === b.key
                          ? "border-gold/60 bg-gold/10 shadow-button-gold"
                          : "border-ivory/12 bg-ivory/[0.03] hover:border-ivory/25 hover:bg-ivory/[0.06]"
                      )}
                    >
                      <div
                        className={cn(
                          "font-serif-display text-base",
                          board === b.key ? "text-gold" : "text-ivory"
                        )}
                      >
                        {b.short}
                      </div>
                      <div className="mt-0.5 text-[10px] text-ivory/50">{b.desc}</div>
                      {board === b.key && (
                        <motion.span
                          layoutId="board-active"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Roll + Year */}
              <div className="grid gap-4 sm:grid-cols-[1fr_0.5fr]">
                <div>
                  <label
                    htmlFor="roll"
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory/55"
                  >
                    Roll Number
                  </label>
                  <input
                    id="roll"
                    value={roll}
                    onChange={(e) => setRoll(e.target.value)}
                    placeholder="e.g. 1042587"
                    inputMode="numeric"
                    className="h-12 w-full rounded-xl border border-ivory/12 bg-ivory/[0.04] px-4 text-ivory placeholder:text-ivory/30 outline-none transition focus:border-gold/50 focus:bg-ivory/[0.06] focus:ring-2 focus:ring-gold/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="year"
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory/55"
                  >
                    Year
                  </label>
                  <select
                    id="year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="h-12 w-full rounded-xl border border-ivory/12 bg-ivory/[0.04] px-3 text-ivory outline-none transition focus:border-gold/50 focus:ring-2 focus:ring-gold/20"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y} className="bg-navy text-ivory">
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit */}
              <Magnetic as="button" strength={0.25}>
                <span
                  className={cn(
                    "group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-soft px-7 py-3.5 text-sm font-semibold text-[oklch(0.16_0.025_264)] shadow-button-gold transition-opacity",
                    loading && "pointer-events-none opacity-70"
                  )}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Searching…
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" /> Search Result
                    </>
                  )}
                </span>
              </Magnetic>

              <p className="flex items-start gap-2 text-[12px] leading-relaxed text-ivory/45">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" />
                We redirect to the official board portal because results are verified
                only on the board's own system. This keeps your data accurate and
                trustworthy.
              </p>
            </form>

            {/* Result panel */}
            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  key={result.ok ? "ok" : "err"}
                  initial={{ opacity: 0, y: 16, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  {result.ok ? (
                    <div className="mt-6 rounded-2xl border border-emerald-brand/30 bg-emerald-brand/[0.08] p-5">
                      <div className="flex items-center gap-2 text-emerald-brand">
                        <ShieldCheck className="h-4 w-4" />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                          Result located
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                        <Meta label="Board" value={result.board} />
                        <Meta label="Roll No." value={result.rollNumber} />
                        <Meta label="Year" value={result.year} />
                      </div>
                      <p className="mt-3 text-[12px] leading-relaxed text-ivory/55">
                        {result.note}
                      </p>
                      <a
                        href={result.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-[13px] font-semibold text-navy transition-transform hover:scale-[1.02]"
                      >
                        View Official Result
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-400/[0.08] p-5">
                      <div className="flex items-center gap-2 text-red-300">
                        <Info className="h-4 w-4" />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                          Couldn't continue
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-ivory/70">{result.message}</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Side: affiliations + note + toppers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="glass rounded-3xl p-6 shadow-card-3d">
              <div className="mb-4 flex items-center gap-2 text-gold">
                <Building2 className="h-4 w-4" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  Affiliated Boards
                </span>
              </div>
              <ul className="space-y-3">
                {BOARDS.map((b) => (
                  <li key={b.key} className="flex items-center justify-between text-sm">
                    <span className="text-ivory/85">{b.short}</span>
                    <span className="font-mono text-[11px] text-ivory/40">{b.home}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-3xl p-6 shadow-card-3d">
              <div className="mb-3 flex items-center gap-2 text-gold">
                <GraduationCap className="h-4 w-4" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  About HEC
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-ivory/60">
                The Higher Education Commission (HEC) oversees universities and
                degree-awarding institutions. Pine Hills is a Grade 6–FSc school, so we
                integrate the relevant{" "}
                <span className="text-ivory/85">Boards of Intermediate &amp; Secondary Education</span>{" "}
                instead — the authorities that actually issue Matric and FSc results.
              </p>
            </div>

            <div className="glass rounded-3xl p-6 shadow-card-3d">
              <div className="mb-4 flex items-center gap-2 text-gold">
                <Award className="h-4 w-4" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  Recent Toppers
                </span>
              </div>
              <ul className="space-y-3">
                {TOPPERS.map((t, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-3 border-b border-ivory/8 pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm text-ivory/90">{t.name}</div>
                      <div className="text-[11px] text-ivory/45">{t.group}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-serif-display text-sm text-gold">
                        {t.position}
                      </div>
                      <div className="text-[10px] text-ivory/40">
                        {t.board} · {t.year}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">{label}</div>
      <div className="mt-0.5 text-sm font-medium text-ivory">{value}</div>
    </div>
  );
}
