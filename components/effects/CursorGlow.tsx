'use client';

import { useMousePosition } from '@/hooks/useMousePosition';
import { useEffect, useState } from 'react';

export function CursorGlow() {
  const { x, y } = useMousePosition();
  const [isTouch, setIsTouch] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Reading browser APIs must happen safely after SSR mount
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    setPrefersReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  if (isTouch || prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      aria-hidden="true"
    >
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-[0.07]"
        style={{
          left: x - 300,
          top: y - 300,
          background:
            'radial-gradient(circle, var(--color-accent-primary) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
