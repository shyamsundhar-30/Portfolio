'use client';

import { motion } from 'framer-motion';
import { experience } from '@/content/experience';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { TimelineNode } from '@/components/ui/TimelineNode';

export function Experience() {
  return (
    <section
      id={SECTION_IDS.experience}
      className="relative py-24 md:py-32"
      aria-label="Experience"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="05" label="EXPERIENCE" />
            <RevealText
              text="Experience & Timeline"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-10"
            />
          </motion.div>
        </motion.div>

        <div className="max-w-xl ml-4 md:ml-8">
          {experience.map((item, index) => (
            <TimelineNode
              key={`${item.year}-${item.title}`}
              item={item}
              index={index}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
