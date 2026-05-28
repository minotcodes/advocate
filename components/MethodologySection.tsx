'use client';

import { ForwardedRef, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { sequence2FrameCount } from '@/lib/sequence';

type MethodologySectionProps = {
  progress: number;
};

export const MethodologySection = forwardRef(function MethodologySection(
  { progress }: MethodologySectionProps,
  ref: ForwardedRef<HTMLElement>
) {
  return (
    <section ref={ref} className="relative h-[180vh] bg-[#060606]" id="methodology">
      <div className="sticky top-0 grid h-screen items-center gap-8 px-6 md:grid-cols-[1.2fr_1fr] md:px-12">
        <div className="relative h-[70vh] overflow-hidden rounded-sm border border-champagne/30 bg-black/50">
          <ScrollSequenceCanvas
            folder="sequence-2"
            frameCount={sequence2FrameCount}
            progress={progress}
            className="h-full w-full"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-6"
        >
          <p className="text-xs uppercase tracking-judicial text-champagne">Methodology</p>
          <h3 className="font-serif text-4xl leading-tight text-marble md:text-5xl">Tradition anchored. Strategy evolved.</h3>
          <p className="max-w-xl text-marble/80">
            Enduring legal principles remain the base layer. Advanced analytics, evidence design, and litigation sequencing
            refine every tactical decision.
          </p>
        </motion.div>
      </div>
    </section>
  );
});
