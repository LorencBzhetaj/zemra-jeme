"use client";

import { motion } from "framer-motion";
import Petals from "./Petals";

type EnvelopeScreenProps = {
  opened: boolean;
  onOpen: () => void;
};

export default function EnvelopeScreen({ opened, onOpen }: EnvelopeScreenProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pb-10 pt-16 text-center">
      {/* background wash */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, var(--blush) 0%, var(--cream) 55%, var(--cream-deep) 100%)",
        }}
      />
      <Petals count={9} />

      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 mt-4"
      >
        <p
          className="text-[13px] uppercase tracking-[0.35em]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--wine)", opacity: 0.7 }}
        >
          një letër e vogël
        </p>
        <h1
          className="mt-3 text-[2.75rem] leading-[1.05] sm:text-6xl"
          style={{ fontFamily: "var(--font-display)", color: "var(--wine-deep)" }}
        >
          Për zemrën
          <br />
          time
        </h1>
      </motion.div>

      {/* envelope */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-8">
        <button
          type="button"
          onClick={onOpen}
          disabled={opened}
          aria-label="Hape letrën"
          className="group relative block h-56 w-72 max-w-[78vw] focus-visible:outline-offset-8 sm:h-64 sm:w-80"
          style={{ perspective: 1200 }}
        >
          {/* envelope body */}
          <motion.div
            animate={opened ? { y: 10, scale: 0.98 } : { y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 rounded-[6px] shadow-[0_18px_40px_-14px_rgba(122,31,58,0.45)]"
            style={{
              background: "linear-gradient(160deg, #efc9cd 0%, #e3aab3 100%)",
            }}
          >
            {/* inner shadow triangle sides */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 top-0"
              style={{
                background:
                  "linear-gradient(115deg, rgba(122,31,58,0.16) 0%, transparent 30%), linear-gradient(245deg, rgba(122,31,58,0.16) 0%, transparent 30%)",
              }}
            />
            {/* letter peeking out when opened */}
            <motion.div
              initial={false}
              animate={opened ? { y: -46, opacity: 1 } : { y: 6, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: opened ? 0.35 : 0 }}
              className="absolute left-1/2 top-2 h-40 w-[86%] -translate-x-1/2 rounded-[3px]"
              style={{
                background: "var(--cream)",
                boxShadow: "0 6px 18px rgba(51,33,42,0.18)",
              }}
            />
          </motion.div>

          {/* flap (folds open) */}
          <motion.div
            className="absolute left-0 top-0 h-1/2 w-full origin-top rounded-t-[6px]"
            animate={opened ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{
              transformStyle: "preserve-3d",
              background: "linear-gradient(200deg, #e3aab3 0%, #d68f9c 100%)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              zIndex: opened ? 0 : 2,
            }}
          />

          {/* wax seal */}
          <motion.div
            animate={opened ? { scale: 0, opacity: 0, rotate: 25 } : { scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xl"
            style={{
              background: "radial-gradient(circle at 35% 30%, #9c2c4d, var(--wine-deep) 75%)",
              boxShadow: "0 6px 14px rgba(92,19,41,0.5), inset 0 -2px 4px rgba(0,0,0,0.25)",
              color: "var(--gold-soft)",
            }}
          >
            ❤
          </motion.div>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10"
      >
        <button
          type="button"
          onClick={onOpen}
          className="rounded-full px-8 py-3 text-sm tracking-[0.15em]"
          style={{
            fontFamily: "var(--font-ui)",
            background: "var(--wine)",
            color: "var(--cream)",
            boxShadow: "0 10px 24px -8px rgba(122,31,58,0.55)",
          }}
        >
          HAPE
        </button>
        <p
          className="mt-3 text-xs"
          style={{ fontFamily: "var(--font-ui)", color: "var(--wine)", opacity: 0.55 }}
        >
          prek zarfin ose butonin
        </p>
      </motion.div>
    </div>
  );
}
