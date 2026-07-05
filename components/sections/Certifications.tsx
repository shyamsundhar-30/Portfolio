'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '@/content/certifications';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { GlassCard } from '@/components/ui/GlassCard';

export function Certifications() {
  return (
    <section
      id={SECTION_IDS.certifications}
      className="relative py-24 md:py-32 bg-bg-secondary/30"
      aria-label="Certifications"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="06" label="CERTIFICATIONS" />
            <RevealText
              text="Certifications"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-10"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => {
              const CardContent = (
                <GlassCard hover className="p-6 h-full relative group">
                  <div className="flex flex-col h-full">
                    {/* Top row with icons */}
                    <div className="flex justify-between items-start mb-4">
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-lg bg-accent-secondary/10 flex items-center justify-center border border-accent-secondary/20">
                        <Award className="w-5 h-5 text-accent-secondary" />
                      </div>
                      {cert.url && (
                        <div className="text-text-muted/40 group-hover:text-accent-secondary transition-colors duration-200">
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-heading font-semibold text-text mb-2 flex-1 group-hover:text-accent-primary transition-colors duration-200">
                      {cert.title}
                    </h3>

                    {/* Issuer */}
                    <p className="text-sm text-text-muted mb-3">{cert.issuer}</p>

                    {/* Period */}
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-accent-secondary/[0.08] border border-accent-secondary/20 text-xs font-mono text-accent-secondary w-fit">
                      {cert.period}
                    </span>
                  </div>
                </GlassCard>
              );

              return (
                <motion.div key={cert.title} variants={fadeUp}>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-secondary rounded-2xl"
                    >
                      {CardContent}
                    </a>
                  ) : (
                    <div className="h-full">{CardContent}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
