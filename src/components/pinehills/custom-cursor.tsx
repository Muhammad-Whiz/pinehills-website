"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState<"link" | "media" | null>(null);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 1100, damping: 50 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 50 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [data-cursor='link'], input, textarea, select, label")) {
        setHovering("link");
      } else if (el.closest("[data-cursor='media'], img, video, .cursor-media")) {
        setHovering("media");
      } else {
        setHovering(null);
      }
    };
    const leave = () => setHidden(true);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = hovering === "media" ? 72 : hovering === "link" ? 52 : 34;

  return (
    <div className="cursor-none-premium pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        className="fixed top-0 left-0 rounded-full border"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: hidden ? 0 : hovering ? 1 : 0.7,
          backgroundColor:
            hovering === "link"
              ? "oklch(0.74 0.135 83 / 0.12)"
              : "oklch(0.74 0.135 83 / 0)",
          borderColor:
            hovering === "media"
              ? "oklch(0.6 0.12 162 / 0.9)"
              : "oklch(0.74 0.135 83 / 0.8)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      />
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-gold"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? 6 : 7,
          height: hovering ? 6 : 7,
          opacity: hidden ? 0 : hovering === "media" ? 0 : 1,
        }}
      />
    </div>
  );
}
