"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { PHOTOS } from "@/lib/content";

type MemoriesScreenProps = {
  onContinue: () => void;
};

const ROTATIONS = [-4, 3, -2, 4, -3, 2];

export default function MemoriesScreen({ onContinue }: MemoriesScreenProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function handleScroll() {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / PHOTOS.length;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActive(Math.min(PHOTOS.length - 1, Math.max(0, idx)));
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden pb-8 pt-14">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% 0%, var(--blush) 0%, var(--cream) 55%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 px-6 text-center"
      >
        <p
          className="text-4xl"
          style={{ fontFamily: "var(--font-display)", color: "var(--wine)" }}
        >
          Kujtimet tona
        </p>
        <p
          className="mt-2 text-[13px] tracking-[0.08em]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--wine)", opacity: 0.6 }}
        >
          rrëshqit për të parë më shumë
        </p>
      </motion.div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="relative z-10 mt-8 flex flex-1 items-center gap-6 overflow-x-auto px-[16vw] snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PHOTOS.map((photo, i) => (
          <motion.figure
            key={photo.src}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
            className="relative shrink-0 snap-center"
            style={{ rotate: `${ROTATIONS[i % ROTATIONS.length]}deg` }}
          >
            <div
              className="w-[62vw] max-w-[280px] rounded-[4px] p-2.5 pb-9"
              style={{
                background: "var(--cream)",
                boxShadow: "0 18px 34px -14px rgba(51,33,42,0.4)",
              }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[var(--cream-deep)]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="62vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
              <figcaption
                className="mt-3 block text-center text-lg"
                style={{ fontFamily: "var(--font-display)", color: "var(--wine)" }}
              >
                {photo.caption}
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-center gap-1.5">
        {PHOTOS.map((_, i) => (
          <span
            key={i}
            className="block h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === active ? 16 : 6,
              background: i === active ? "var(--wine)" : "rgba(122,31,58,0.25)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mt-6 flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="flex items-center gap-2 rounded-full px-7 py-3 text-sm tracking-[0.12em]"
          style={{
            fontFamily: "var(--font-ui)",
            background: "var(--wine)",
            color: "var(--cream)",
            boxShadow: "0 10px 24px -8px rgba(122,31,58,0.5)",
          }}
        >
          VAZHDO
          <span aria-hidden>→</span>
        </button>
      </div>
    </div>
  );
}
