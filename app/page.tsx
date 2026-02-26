'use client';

import { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { clamp } from '@/lib/sequence';
import { HeroSection } from '@/components/HeroSection';
import { ValueSection } from '@/components/ValueSection';
import { MethodologySection } from '@/components/MethodologySection';
import { ContactSection } from '@/components/ContactSection';

export default function Page() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1,
      easing: (t: number) => 1 - Math.pow(1 - t, 4)
    });

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  const heroProgress = useMemo(() => {
    const max = typeof window === 'undefined' ? 1 : window.innerHeight * 1.2;
    return clamp(scrollY / max, 0, 1);
  }, [scrollY]);

  const methodologyProgress = useMemo(() => {
    if (typeof window === 'undefined') return 0;
    const start = window.innerHeight * 2.6;
    const range = window.innerHeight * 1.2;
    return clamp((scrollY - start) / range, 0, 1);
  }, [scrollY]);

  return (
    <main className="overflow-x-hidden">
      <HeroSection progress={heroProgress} />
      <ValueSection />
      <MethodologySection progress={methodologyProgress} />
      <ContactSection />
    </main>
  );
}
