'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1,
      smoothWheel: true,
      touchMultiplier: 1,
      easing: (t: number) => 1 - Math.pow(1 - t, 4)
    });

    let rafId = 0;

    const onAnimationFrame = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(onAnimationFrame);
    };

    rafId = requestAnimationFrame(onAnimationFrame);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
};
