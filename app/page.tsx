'use client';

import { useRef } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ValueSection } from '@/components/ValueSection';
import { MethodologySection } from '@/components/MethodologySection';
import { ContactSection } from '@/components/ContactSection';
import { useLenis } from '@/hooks/useLenis';
import { useSectionProgress } from '@/hooks/useSectionProgress';

export default function Page() {
  useLenis();

  const heroRef = useRef<HTMLElement>(null);
  const methodologyRef = useRef<HTMLElement>(null);

  const heroProgress = useSectionProgress(heroRef, 0);
  const methodologyProgress = useSectionProgress(methodologyRef, 0.1);

  return (
    <main className="overflow-x-hidden">
      <HeroSection ref={heroRef} progress={heroProgress} />
      <ValueSection />
      <MethodologySection ref={methodologyRef} progress={methodologyProgress} />
      <ContactSection />
    </main>
  );
}
