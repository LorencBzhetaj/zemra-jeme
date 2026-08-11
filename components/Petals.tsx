"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type PetalsProps = {
  count?: number;
  color?: string;
};

export default function Petals({ count = 10, color = "var(--gold-soft)" }: PetalsProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.round((i / count) * 100 + (i % 3) * 3),
        delay: (i * 1.7) % 9,
        duration: 9 + (i % 5) * 2.5,
        size: 8 + (i % 4) * 4,
        drift: i % 2 === 0 ? 1 : -1,
      })),
    [count]
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: "-10%", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "110%",
            x: [0, p.drift * 18, 0, p.drift * -18, 0],
            opacity: [0, 0.8, 0.8, 0],
            rotate: 220 * p.drift,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            borderRadius: "60% 40% 60% 40% / 60% 40% 60% 40%",
            background: color,
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  );
}
