"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHydrated(true);
  }, []);

  if (!hydrated || reduce) return null;

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="from-amber via-teal to-amber fixed inset-x-0 top-14 z-40 h-[2px] origin-left bg-gradient-to-r"
    />
  );
}
