'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { TimelineItem } from '@/types';

interface TimelineNodeProps {
  item: TimelineItem;
  index: number;
  isLast: boolean;
}

export function TimelineNode({ item, index, isLast }: TimelineNodeProps) {
  return (
    <motion.div
      className="relative flex gap-6 pb-10 last:pb-0"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Line + dot */}
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            'w-3 h-3 rounded-full border-2 border-accent-primary bg-bg z-10',
            'shadow-[0_0_8px_rgba(0,242,254,0.4)]'
          )}
        />
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-accent-primary/40 to-accent-primary/5 mt-1" />
        )}
      </div>

      {/* Content */}
      <div className="pb-2 -mt-0.5">
        <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold text-accent-primary bg-accent-primary/10 mb-2">
          {item.year}
        </span>
        <h3 className="text-base font-semibold text-text">{item.title}</h3>
        {item.org && (
          <p className="text-sm text-text-muted mt-0.5">{item.org}</p>
        )}
        {item.role && (
          <p className="text-xs font-mono text-accent-primary/70 mt-1">{item.role}</p>
        )}
      </div>
    </motion.div>
  );
}
