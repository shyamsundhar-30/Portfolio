'use client';

import { motion } from 'framer-motion';
import { projects } from '@/content/projects';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { BentoCard } from '@/components/ui/BentoCard';

export function Projects() {
  return (
    <section
      id={SECTION_IDS.projects}
      className="relative py-24 md:py-32"
      aria-label="Projects"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="03" label="PROJECTS" />
            <RevealText
              text="Featured Projects"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-4"
            />
            <p className="text-text-muted max-w-2xl mb-10">
              A selection of projects showcasing my skills in software development, system design, and problem-solving.
            </p>
          </motion.div>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <BentoCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
