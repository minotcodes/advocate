export const sequence1FrameCount = 240;
export const sequence2FrameCount = 180;

export const sequenceFramePath = (folder: string, frame: number): string => {
  const padded = String(frame).padStart(4, '0');
  return `/${folder}/${padded}.jpg`;
};

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));
