'use client';

import { RefObject, useEffect, useState } from 'react';
import { clamp } from '@/lib/sequence';

const calculateProgress = (element: HTMLElement, offset = 0): number => {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const start = viewportHeight * offset;
  const total = rect.height - viewportHeight + start;

  if (total <= 0) return rect.top <= start ? 1 : 0;

  const traveled = start - rect.top;
  return clamp(traveled / total, 0, 1);
};

export const useSectionProgress = (ref: RefObject<HTMLElement>, offset = 0): number => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let rafId = 0;

    const update = () => {
      setProgress(calculateProgress(element, offset));
      rafId = 0;
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestUpdate();
        }
      },
      { threshold: [0, 0.2, 0.5, 1] }
    );

    observer.observe(element);

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    requestUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [offset, ref]);

  return progress;
};
