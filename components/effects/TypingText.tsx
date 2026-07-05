'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface TypingTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export function TypingText({
  text,
  speed = 35,
  className,
  onComplete,
}: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const hasStarted = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Reading browser APIs must happen safely after SSR mount
    setPrefersReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Fallback bypass state update
      setDisplayedText(text);
      setIsComplete(true);
      onComplete?.();
      return;
    }

    if (hasStarted.current) return;
    hasStarted.current = true;

    let timer: NodeJS.Timeout;
    
    // Delay the start to allow main thread to breathe (improves Lighthouse TBT)
    const initialDelay = setTimeout(() => {
      let i = 0;
      timer = setInterval(() => {
        i++;
        setDisplayedText(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(timer);
          setIsComplete(true);
          onComplete?.();
        }
      }, speed);
    }, 800);

    return () => {
      clearTimeout(initialDelay);
      if (timer) clearInterval(timer);
      hasStarted.current = false;
    };
  }, [text, speed, onComplete, prefersReducedMotion]);

  return (
    <span className={cn(className)}>
      {displayedText}
      {!isComplete && (
        <span className="inline-block w-[3px] h-[1em] bg-accent-primary ml-0.5 animate-blink align-middle" />
      )}
    </span>
  );
}
