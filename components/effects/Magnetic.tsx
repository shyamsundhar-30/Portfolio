'use client';

import { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function Magnetic({
  children,
  intensity = 0.5,
  springOptions = { stiffness: 150, damping: 15, mass: 0.1 },
}: {
  children: React.ReactNode;
  intensity?: number;
  springOptions?: { stiffness?: number; damping?: number; mass?: number };
}) {
  const ref = useRef<HTMLDivElement>(null);
  
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const springX = useSpring(0, springOptions);
  const springY = useSpring(0, springOptions);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    setPosition({ x: middleX * intensity, y: middleY * intensity });
    springX.set(middleX * intensity);
    springY.set(middleY * intensity);
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
    springX.set(0);
    springY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
      style={{
        x: springX,
        y: springY,
      }}
    >
      {children}
    </motion.div>
  );
}
