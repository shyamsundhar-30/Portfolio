'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StatusTickerProps {
  items: string[];
  className?: string;
}

export function StatusTicker({ items, className }: StatusTickerProps) {
  const duplicatedItems = [...items, ...items];

  return (
    <div
      className={cn(
        'overflow-hidden relative',
        'before:absolute before:left-0 before:top-0 before:bottom-0 before:w-12 before:bg-gradient-to-r before:from-bg before:to-transparent before:z-10',
        'after:absolute after:right-0 after:top-0 after:bottom-0 after:w-12 after:bg-gradient-to-l after:from-bg after:to-transparent after:z-10',
        className
      )}
    >
      <motion.div
        className="flex gap-6 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
      >
        {duplicatedItems.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-2 text-xs font-mono text-text-muted/60"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-primary/40" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
