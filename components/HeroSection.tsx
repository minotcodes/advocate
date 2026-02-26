'use client';

import { motion, useTransform } from 'framer-motion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { sequence1FrameCount } from '@/lib/sequence';

type HeroSectionProps = {
  progress: number;
};

export function HeroSection({ progress }: HeroSectionProps) {
  const headlineOpacity = useTransform(() => (progress > 0.7 ? (progress - 0.7) / 0.3 : 0));
  const bodyOpacity = useTransform(() => (progress > 0.92 ? (progress - 0.92) / 0.08 : 0));

  return (
    <section className="relative h-[220vh]" id="hero">
      <div className="sticky top-0 h-screen overflow-hidden">
        <ScrollSequenceCanvas
          folder="sequence-1"
          frameCount={sequence1FrameCount}
          progress={progress}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/65" />
        <div className="absolute inset-0 flex items-end">
          <div className="section-shell pb-20">
            <motion.p style={{ opacity: headlineOpacity }} className="text-xs uppercase tracking-judicial text-champagne">
              Supreme Court Grade Representation
            </motion.p>
            <motion.h1
              style={{ opacity: headlineOpacity }}
              className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl"
            >
              From Legal Complexity to Structured Resolution.
            </motion.h1>
            <motion.p style={{ opacity: bodyOpacity }} className="mt-6 max-w-2xl text-lg text-marble/85">
              Authority built on disciplined analysis, strategic foresight, and decisive courtroom execution.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
