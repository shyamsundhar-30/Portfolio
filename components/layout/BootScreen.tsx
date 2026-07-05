'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootSequence = [
  'initializing portfolio...',
  'loading modules...',
  'building ui...',
  'optimizing assets...',
  'done.',
];

export function BootScreen({ children }: { children: React.ReactNode }) {
  const [isBooting, setIsBooting] = useState(true);
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    // Check if we've already booted in this session
    const hasBooted = sessionStorage.getItem('hasBooted');
    if (hasBooted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Needed to read sessionStorage securely after SSR
      setIsBooting(false);
      return;
    }

    // Sequence timing
    let timeoutId: NodeJS.Timeout;

    const runSequence = () => {
      let line = 0;
      const intervalId = setInterval(() => {
        line++;
        if (line < bootSequence.length) {
          setCurrentLine(line);
        } else {
          clearInterval(intervalId);
          timeoutId = setTimeout(() => {
            sessionStorage.setItem('hasBooted', 'true');
            setIsBooting(false);
          }, 500); // Wait a bit after 'done.' before unmounting
        }
      }, 400); // 400ms per line
    };

    runSequence();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isBooting ? (
        <motion.div
          key="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg font-mono text-sm"
        >
          <div className="w-full max-w-md p-6 flex flex-col gap-2">
            {bootSequence.slice(0, currentLine + 1).map((text, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                <span className="text-accent-primary">❯</span>
                <span className={index === bootSequence.length - 1 ? 'text-emerald-400' : 'text-text-muted'}>
                  {text}
                </span>
              </motion.div>
            ))}
            {currentLine < bootSequence.length - 1 && (
              <motion.div
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2.5 h-4 bg-text-muted mt-1"
              />
            )}
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
