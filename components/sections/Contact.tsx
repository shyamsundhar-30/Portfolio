'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { socialLinks } from '@/content/social';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealText } from '@/components/effects/RevealText';
import { Magnetic } from '@/components/effects/Magnetic';
import { TerminalWindow } from '@/components/ui/TerminalWindow';

const contactIconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: Mail,
} as const;

const contactEntries = [
  { label: 'GitHub', value: 'github.com/shyamsundhar-30', href: 'https://github.com/shyamsundhar-30' },
  { label: 'LinkedIn', value: 'linkedin.com/in/shyamsundhar-j-137b53329', href: 'https://linkedin.com/in/shyamsundhar-j-137b53329' },
  { label: 'Email', value: 'shyamsundharj2@gmail.com', href: 'mailto:shyamsundharj2@gmail.com' },
  { label: 'Location', value: 'Chennai, Tamil Nadu', href: '' },
];

export function Contact() {
  return (
    <section
      id={SECTION_IDS.contact}
      className="relative py-24 md:py-32"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel index="07" label="CONTACT" />
            <RevealText
              text="Get in Touch"
              className="text-3xl md:text-4xl font-heading font-bold text-text mb-4"
            />
            <p className="text-text-muted max-w-xl mb-10">
              I&apos;m always open to discussing new opportunities, collaborations, or just having a chat about technology.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-lg">
            <TerminalWindow title="shyam@portfolio ~ connect">
              <div className="space-y-1">
                <p>
                  <span className="text-accent-primary">❯</span>{' '}
                  <span className="text-text/80">connect</span>
                </p>
                {contactEntries.map((entry) => (
                  <p key={entry.label} className="flex gap-3">
                    <span className="text-text-muted/50 w-20 shrink-0">{entry.label}</span>
                    {entry.href ? (
                      <a
                        href={entry.href}
                        target={entry.label !== 'Email' ? '_blank' : undefined}
                        rel={entry.label !== 'Email' ? 'noopener noreferrer' : undefined}
                        className="text-accent-primary hover:underline underline-offset-2"
                      >
                        {entry.value}
                      </a>
                    ) : (
                      <span className="text-text/70">{entry.value}</span>
                    )}
                  </p>
                ))}
              </div>
            </TerminalWindow>
          </motion.div>

          {/* Social buttons */}
          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = contactIconMap[link.icon];
              return (
                <Magnetic key={link.label} intensity={0.2}>
                  <a
                    href={link.href}
                    target={link.icon !== 'email' ? '_blank' : undefined}
                    rel={link.icon !== 'email' ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-text-muted hover:text-accent-primary bg-white/[0.03] border border-white/[0.08] hover:border-accent-primary/30 hover:bg-white/[0.06] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </a>
                </Magnetic>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
