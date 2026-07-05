'use client';

import { motion } from 'framer-motion';
import { profile, profileStats } from '@/content/profile';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

const highlightWords = ['backend', 'cybersecurity', 'system design', 'digital forensics', 'scalable'];

function highlightText(text: string): React.ReactNode {
  const regex = new RegExp(`(${highlightWords.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, i) => {
    if (highlightWords.some((w) => w.toLowerCase() === part.toLowerCase())) {
      return (
        <span key={i} className="text-accent-primary font-medium">
          {part}
        </span>
      );
    }
    return part;
  });
}

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      className="relative py-24 md:py-32"
      aria-label="About"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="01" label="ABOUT" />
            <RevealText
              text="About Me"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-8"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <GlassCard className="p-8 md:p-10">
              <div className="space-y-4 text-text-muted leading-relaxed">
                {profile.about.map((paragraph, i) => (
                  <p key={i}>{highlightText(paragraph)}</p>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {profileStats.map((stat) => (
              <GlassCard key={stat.label} className="p-6" hover>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
