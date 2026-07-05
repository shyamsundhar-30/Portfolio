'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { cn } from '@/lib/utils';
import { TechPill } from './TechPill';
import { Button } from './Button';
import type { Project } from '@/types';

interface BentoCardProps {
  project: Project;
  index: number;
}

export function BentoCard({ project, index }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setRotateX((y - 0.5) * -6);
    setRotateY((x - 0.5) * 6);
    setGlowX(x * 100);
    setGlowY(y * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowX(50);
    setGlowY(50);
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
      }}
    >
      <div
        className={cn(
          'relative h-full rounded-2xl border border-white/[0.08] bg-card/70 backdrop-blur-xl',
          'p-6 flex flex-col',
          'transition-[border-color,box-shadow] duration-300 ease-out',
          'group-hover:border-accent-primary/25',
          'group-hover:shadow-[0_0_40px_rgba(0,242,254,0.08)]',
          'motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out'
        )}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          backgroundImage: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(0,242,254,0.06) 0%, transparent 60%)`,
        }}
      >
        {/* Category label */}
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent-primary/60 mb-3">
          {project.subtitle}
        </span>

        {/* Title */}
        <h3 className="text-xl font-semibold text-text font-heading mb-2 group-hover:text-accent-primary transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-text-muted leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <ul className="space-y-1.5 mb-4">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-text-muted/80"
              >
                <span className="text-accent-primary mt-0.5 shrink-0">▸</span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Tech pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto">
          <Button
            variant="secondary"
            size="sm"
            href={project.githubUrl || undefined}
            external
            disabled={!project.githubUrl}
          >
            <FaGithub className="w-3.5 h-3.5" />
            GitHub
          </Button>
          <Button
            variant="secondary"
            size="sm"
            href={project.liveUrl || undefined}
            external
            disabled={!project.liveUrl}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
