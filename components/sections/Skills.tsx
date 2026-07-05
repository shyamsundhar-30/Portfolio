'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '@/content/skills';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer, tabContent, staggerFast } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { TerminalWindow } from '@/components/ui/TerminalWindow';
import { cn } from '@/lib/utils';

export function Skills() {
  const [activeTab, setActiveTab] = useState(skills[0].id);
  const activeCategory = skills.find((s) => s.id === activeTab) ?? skills[0];

  return (
    <section
      id={SECTION_IDS.skills}
      className="relative py-24 md:py-32 bg-bg-secondary/30"
      aria-label="Skills"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="04" label="SKILLS" />
            <RevealText
              text="Skills & Technologies"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-10"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-2xl">
            <TerminalWindow title="shyam@portfolio ~ skills">
              {/* Tabs */}
              <div className="flex flex-wrap gap-1 mb-4 -mt-1">
                {skills.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveTab(category.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200',
                      'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-primary',
                      activeTab === category.id
                        ? 'bg-accent-primary/15 text-accent-primary border border-accent-primary/30'
                        : 'text-text-muted/60 hover:text-text-muted hover:bg-white/[0.04] border border-transparent'
                    )}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="min-h-[140px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    variants={tabContent}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <motion.div
                      variants={staggerFast}
                      initial="hidden"
                      animate="visible"
                      className="space-y-1.5"
                    >
                      {activeCategory.items.map((item) => (
                        <motion.div
                          key={item}
                          variants={{
                            hidden: { opacity: 0, x: -8 },
                            visible: { opacity: 1, x: 0 },
                          }}
                          className="flex items-center gap-2"
                        >
                          <span className="text-accent-primary text-xs">❯</span>
                          <span className="text-text/80 text-sm">{item}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TerminalWindow>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
