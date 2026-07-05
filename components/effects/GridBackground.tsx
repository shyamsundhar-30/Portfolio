'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export function GridBackground() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Grid pattern */}
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          y: y1,
          backgroundImage: `
            linear-gradient(rgba(0,242,254,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,242,254,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Radial fade mask */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 30%, var(--color-bg) 100%)',
        }}
      />
      {/* Subtle dots */}
      <motion.div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          y: y2,
          backgroundImage:
            'radial-gradient(circle, var(--color-accent-primary) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />
    </div>
  );
}
