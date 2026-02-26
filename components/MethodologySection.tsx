'use client';

import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { sequence2FrameCount } from '@/lib/sequence';

type MethodologySectionProps = {
  progress: number;
};

export function MethodologySection({ progress }: MethodologySectionProps) {
  return (
    <section className="relative h-[180vh] bg-[#060606]" id="methodology">
      <div className="sticky top-0 grid h-screen items-center gap-8 px-6 md:grid-cols-[1.2fr_1fr] md:px-12">
        <div className="relative h-[70vh] overflow-hidden rounded-sm border border-champagne/30 bg-black/50">
          <ScrollSequenceCanvas
            folder="sequence-2"
            frameCount={sequence2FrameCount}
            progress={progress}
            className="h-full w-full"
          />
        </div>
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-judicial text-champagne">Methodology</p>
          <h3 className="font-serif text-4xl leading-tight text-marble md:text-5xl">Tradition anchored. Strategy evolved.</h3>
          <p className="max-w-xl text-marble/80">
            Enduring legal principles remain the base layer. Advanced analytics, evidence design, and litigation sequencing
            refine every tactical decision.
          </p>
        </div>
      </div>
    </section>
  );
}
