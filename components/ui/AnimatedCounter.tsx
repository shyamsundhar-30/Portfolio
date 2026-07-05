'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = '',
  label,
  duration = 2000,
  className,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const isDecimal = value % 1 !== 0;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;
      const progress = current / steps;
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = eased * value;

      setCount(isDecimal ? parseFloat(currentValue.toFixed(3)) : Math.round(currentValue));

      if (current >= steps) {
        setCount(value);
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  const displayValue = value % 1 !== 0 ? count.toFixed(3) : count.toString();

  return (
    <div ref={ref} className={cn('text-center', className)}>
      <div className="text-3xl md:text-4xl font-bold text-text font-heading tabular-nums">
        {displayValue}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-mono uppercase tracking-widest text-text-muted">
        {label}
      </div>
    </div>
  );
}
