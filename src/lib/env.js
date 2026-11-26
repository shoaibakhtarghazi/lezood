// Browser feature checks. They are functions (not constants) because Next.js also renders
// client components on the server, where `window` does not exist.
export const isBrowser = typeof window !== 'undefined';

export const prefersReducedMotion = () =>
  isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
  isBrowser && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
