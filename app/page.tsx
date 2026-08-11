"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import EnvelopeScreen from "@/components/EnvelopeScreen";
import LetterScreen from "@/components/LetterScreen";
import MemoriesScreen from "@/components/MemoriesScreen";
import FinalScreen from "@/components/FinalScreen";
import ProgressDots from "@/components/ProgressDots";

const TOTAL_STEPS = 4;

export default function Home() {
  const [step, setStep] = useState(0);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  function openEnvelope() {
    if (envelopeOpened) return;
    setEnvelopeOpened(true);
    window.setTimeout(() => setStep(1), 900);
  }

  function goTo(i: number) {
    if (i === 0 && !envelopeOpened) return;
    setStep(i);
  }

  function replay() {
    setEnvelopeOpened(false);
    setStep(0);
  }

  return (
    <main className="relative h-dvh w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-0"
        >
          {step === 0 && <EnvelopeScreen opened={envelopeOpened} onOpen={openEnvelope} />}
          {step === 1 && <LetterScreen onContinue={() => goTo(2)} />}
          {step === 2 && <MemoriesScreen onContinue={() => goTo(3)} />}
          {step === 3 && <FinalScreen onReplay={replay} />}
        </motion.div>
      </AnimatePresence>

      {step < 3 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center">
          <div className="pointer-events-auto">
            <ProgressDots total={TOTAL_STEPS - 1} current={step} onDotClick={goTo} />
          </div>
        </div>
      )}
    </main>
  );
}
