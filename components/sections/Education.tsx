'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, GraduationCap } from 'lucide-react';
import { education } from '@/content/education';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { GlassCard } from '@/components/ui/GlassCard';

export function Education() {
  return (
    <section
      id={SECTION_IDS.education}
      className="relative py-24 md:py-32 bg-bg-secondary/30"
      aria-label="Education"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="02" label="EDUCATION" />
            <RevealText
              text="Education"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-10"
            />
          </motion.div>

          <div className="space-y-6">
            {education.map((entry) => (
              <motion.div key={entry.institution} variants={fadeUp}>
                <GlassCard hover className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                    {/* Icon */}
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center border border-accent-primary/20">
                      <GraduationCap className="w-6 h-6 text-accent-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-lg font-heading font-semibold text-text">
                        {entry.degree}
                      </h3>
                      <p className="text-sm text-text-muted mt-1">{entry.institution}</p>

                      <div className="flex flex-wrap items-center gap-4 mt-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted/70">
                          <Calendar className="w-3.5 h-3.5" />
                          {entry.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted/70">
                          <MapPin className="w-3.5 h-3.5" />
                          {entry.location}
                        </span>
                      </div>

                      <div className="mt-3 inline-block px-3 py-1 rounded-lg bg-accent-primary/[0.08] border border-accent-primary/20">
                        <span className="text-xs font-mono text-accent-primary font-medium">
                          {entry.detail}
                        </span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
