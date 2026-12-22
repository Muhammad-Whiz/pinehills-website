"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Only show once per session
    if (sessionStorage.getItem("ph_loaded")) {
      setProgress(100);
      setDone(true);
      setVisible(false);
      return;
    }

    let p = 0;
    const interval = setInterval(() => {
      // organic, non-linear progress
      const step = Math.max(0.6, (100 - p) * 0.06 + Math.random() * 2.2);
      p = Math.min(100, p + step);
      setProgress(Math.floor(p));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setDone(true), 350);
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem("ph_loaded", "1");
        }, 1150);
      }
    }, 55);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[oklch(0.13_0.03_264)]"
          style={{ pointerEvents: done ? "none" : "auto" }}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            filter: "blur(12px)",
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 50% at 50% 45%, oklch(0.74 0.135 83 / 0.16) 0%, transparent 70%)",
            }}
          />
          {/* Floating particles */}
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-gold/60"
              style={{
                width: 2 + Math.random() * 3,
                height: 2 + Math.random() * 3,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                filter: "blur(0.5px)",
              }}
              animate={{
                y: [0, -30 - Math.random() * 40],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.84, opacity: 0, filter: "blur(14px)" }}
            animate={{
              scale: 1,
              opacity: 1,
              filter: "blur(0px)",
            }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative h-24 w-24 sm:h-28 sm:w-28">
              <motion.div
                animate={{
                  filter: done
                    ? "drop-shadow(0 0 30px oklch(0.74 0.135 83 / 0.8))"
                    : "drop-shadow(0 0 14px oklch(0.74 0.135 83 / 0.35))",
                }}
                transition={{ duration: 0.6 }}
                className="h-full w-full"
              >
                <Image
                  src="/pinehills-logo.png"
                  alt="Pine Hills"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
              {/* rotating ring */}
              <motion.div
                className="absolute -inset-3 rounded-full border border-gold/25"
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-6 text-center"
            >
              <div className="font-serif-display text-2xl tracking-[0.18em] text-ivory sm:text-3xl">
                PINE&nbsp;HILLS
              </div>
              <div className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.42em] text-gold/80">
                Where Future Leaders Begin
              </div>
            </motion.div>
          </motion.div>

          {/* Progress */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute bottom-10 left-1/2 z-10 w-[min(78vw,360px)] -translate-x-1/2"
          >
            <div className="mb-2 flex items-end justify-between text-ivory/70">
              <span className="text-[10px] uppercase tracking-[0.3em]">
                Loading Experience
              </span>
              <span className="font-mono text-sm text-gold tabular-nums">
                {String(progress).padStart(2, "0")}
              </span>
            </div>
            <div className="h-px w-full overflow-hidden bg-ivory/15">
              <motion.div
                className="h-full bg-gradient-to-r from-gold via-gold-soft to-gold"
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
