"use client";

import { motion } from "framer-motion";
import { LETTER_TEXT, LETTER_SIGNOFF } from "@/lib/content";

type LetterScreenProps = {
  onContinue: () => void;
};

export default function LetterScreen({ onContinue }: LetterScreenProps) {
  const words = LETTER_TEXT.split(" ");

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden px-5 pb-8 pt-14">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% 0%, var(--cream-deep) 0%, var(--cream) 60%)",
        }}
      />

      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center text-4xl"
        style={{ fontFamily: "var(--font-display)", color: "var(--wine)" }}
      >
        Një letër për ty
      </motion.p>

      <div
        className="relative z-10 mx-auto mt-6 flex max-w-[520px] flex-1 flex-col overflow-y-auto rounded-[10px] px-6 py-8"
        style={{
          background:
            "repeating-linear-gradient(var(--cream) 0px, var(--cream) 34px, rgba(122,31,58,0.08) 35px)",
          boxShadow:
            "0 30px 60px -30px rgba(51,33,42,0.35), inset 0 0 0 1px rgba(122,31,58,0.08)",
        }}
      >
        <p
          className="text-[1.35rem] leading-[35px] sm:text-[1.5rem] sm:leading-[35px]"
          style={{ fontFamily: "var(--font-body)", color: "var(--plum-ink)" }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.028 }}
              className="mr-[0.3em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 + words.length * 0.028 + 0.4 }}
          className="mt-6 text-3xl"
          style={{ fontFamily: "var(--font-display)", color: "var(--wine)" }}
        >
          {LETTER_SIGNOFF} ❤️
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15 + words.length * 0.028 + 0.8 }}
        className="relative z-10 mt-6 flex justify-center"
      >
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
      </motion.div>
    </div>
  );
}
