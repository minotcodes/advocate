'use client';

import { useEffect, useMemo, useRef } from 'react';
import { clamp, sequenceFramePath } from '@/lib/sequence';

type ScrollSequenceCanvasProps = {
  folder: string;
  frameCount: number;
  className?: string;
  progress: number;
  priorityFrames?: number;
};

export function ScrollSequenceCanvas({
  folder,
  frameCount,
  className,
  progress,
  priorityFrames = 36
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  const images = useMemo(() => {
    return Array.from({ length: frameCount }, (_, index) => {
      const image = new Image();
      image.src = sequenceFramePath(folder, index + 1);
      return image;
    });
  }, [folder, frameCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    contextRef.current = context;

    const onResize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawFrame(progress);
    };

    const drawFrame = (value: number) => {
      const frame = Math.round(clamp(value, 0, 1) * (frameCount - 1));
      const image = images[frame];
      if (!image || !image.complete) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      const imageRatio = image.width / image.height;
      const canvasRatio = width / height;
      let drawWidth = width;
      let drawHeight = height;
      let drawX = 0;
      let drawY = 0;

      if (imageRatio > canvasRatio) {
        drawHeight = height;
        drawWidth = drawHeight * imageRatio;
        drawX = (width - drawWidth) / 2;
      } else {
        drawWidth = width;
        drawHeight = drawWidth / imageRatio;
        drawY = (height - drawHeight) / 2;
      }

      context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
    };

    window.addEventListener('resize', onResize);

    images.slice(0, priorityFrames).forEach((image) => {
      if (!image.complete) {
        image.addEventListener('load', () => drawFrame(progress), { once: true });
      }
    });

    onResize();
    drawFrame(progress);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [frameCount, images, priorityFrames, progress]);

  useEffect(() => {
    const context = contextRef.current;
    const canvas = canvasRef.current;
    if (!context || !canvas) return;

    const frame = Math.round(clamp(progress, 0, 1) * (frameCount - 1));
    const image = images[frame];
    if (!image || !image.complete) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    context.clearRect(0, 0, width, height);

    const imageRatio = image.width / image.height;
    const canvasRatio = width / height;
    let drawWidth = width;
    let drawHeight = height;
    let drawX = 0;
    let drawY = 0;

    if (imageRatio > canvasRatio) {
      drawHeight = height;
      drawWidth = drawHeight * imageRatio;
      drawX = (width - drawWidth) / 2;
    } else {
      drawWidth = width;
      drawHeight = drawWidth / imageRatio;
      drawY = (height - drawHeight) / 2;
    }

    context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  }, [frameCount, images, progress]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
