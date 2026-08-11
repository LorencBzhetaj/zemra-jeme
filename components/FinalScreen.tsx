"use client";

import { motion } from "framer-motion";
import Petals from "./Petals";

type FinalScreenProps = {
  onReplay: () => void;
};

export default function FinalScreen({ onReplay }: FinalScreenProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 40%, var(--wine-deep) 0%, var(--midnight) 70%, var(--midnight-deep) 100%)",
        }}
      />
      <Petals count={14} color="var(--gold-soft)" />

      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.4em" }}
        animate={{ opacity: 1, letterSpacing: "0.35em" }}
        transition={{ duration: 1 }}
        className="relative z-10 text-xs uppercase"
        style={{ fontFamily: "var(--font-ui)", color: "var(--gold-soft)", opacity: 0.85 }}
      >
        përgjithmonë
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
        className="relative z-10 mt-4 text-6xl leading-[1.05] sm:text-7xl"
        style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
      >
        Te dua
        <br />
        përjetë
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 mt-10 text-2xl"
        style={{ color: "var(--gold-soft)" }}
        aria-hidden
      >
        ❤
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        type="button"
        onClick={onReplay}
        className="relative z-10 mt-12 text-xs tracking-[0.2em] underline underline-offset-4"
        style={{ fontFamily: "var(--font-ui)", color: "var(--gold-soft)", opacity: 0.7 }}
      >
        RILEXOJE
      </motion.button>
    </div>
  );
}
