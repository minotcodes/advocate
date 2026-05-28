'use client';

import { ForwardedRef, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { sequence1FrameCount } from '@/lib/sequence';

type HeroSectionProps = {
  progress: number;
};

const fadeIn = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 }
};

export const HeroSection = forwardRef(function HeroSection(
  { progress }: HeroSectionProps,
  ref: ForwardedRef<HTMLElement>
) {
  return (
    <section ref={ref} className="relative h-[220vh]" id="hero">
      <div className="sticky top-0 h-screen overflow-hidden bg-obsidian">
        <ScrollSequenceCanvas
          folder="sequence-1"
          frameCount={sequence1FrameCount}
          progress={progress}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
        <div className="absolute inset-0 flex items-end">
          <div className="section-shell pb-20">
            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate={progress > 0.7 ? 'visible' : 'hidden'}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="text-xs uppercase tracking-judicial text-champagne"
            >
              Supreme Court Grade Representation
            </motion.p>
            <motion.h1
              variants={fadeIn}
              initial="hidden"
              animate={progress > 0.7 ? 'visible' : 'hidden'}
              transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }}
              className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl"
            >
              From Legal Complexity to Structured Resolution.
            </motion.h1>
            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate={progress > 0.92 ? 'visible' : 'hidden'}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="mt-6 max-w-2xl text-lg text-marble/85"
            >
              Authority built on disciplined analysis, strategic foresight, and decisive courtroom execution.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
});
