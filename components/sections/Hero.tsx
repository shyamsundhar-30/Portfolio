'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowDown, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '@/content/profile';
import { socialLinks } from '@/content/social';
import { SECTION_IDS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { TypingText } from '@/components/effects/TypingText';
import { GridBackground } from '@/components/effects/GridBackground';
import { MeshGradient } from '@/components/effects/MeshGradient';
import { RevealText } from '@/components/effects/RevealText';
import { Button } from '@/components/ui/Button';
import { StatusTicker } from '@/components/ui/StatusTicker';
import { Magnetic } from '@/components/effects/Magnetic';

const socialIconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: Mail,
} as const;

const tickerItems = [
  'Backend Development',
  'Cybersecurity',
  'System Design',
  'Software Engineering',
  'Machine Learning',
  'Digital Forensics',
];

export function Hero() {
  const handleScrollToProjects = () => {
    document.getElementById(SECTION_IDS.projects)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.getElementById(SECTION_IDS.contact)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id={SECTION_IDS.home}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Backgrounds */}
      <GridBackground />
      <MeshGradient />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 md:py-40">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Status ticker */}
          <motion.div variants={fadeUp} className="mb-8 w-full max-w-lg">
            <StatusTicker items={tickerItems} />
          </motion.div>
          {/* Name */}
          <motion.div variants={fadeUp} className="mb-6 flex flex-col items-center">
            <span className="text-accent-primary font-mono text-sm md:text-base font-semibold tracking-wider uppercase mb-2">
              Hello, I&apos;m
            </span>
            <RevealText
              text={profile.name}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-text justify-center"
            />
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text/80 leading-[1.2] max-w-4xl mt-4"
          >
            <TypingText text={profile.headline} speed={25} />
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mt-6 text-base md:text-lg text-text-muted max-w-2xl leading-relaxed"
          >
            {profile.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Magnetic intensity={0.15}>
              <Button variant="primary" size="lg" onClick={handleScrollToProjects}>
                View Projects
                <ArrowDown className="w-4 h-4" />
              </Button>
            </Magnetic>
            <Magnetic intensity={0.15}>
              <Button
                variant="secondary"
                size="lg"
                href="/resume/SHYAM_SUNDHAR_J_RESUME.pdf"
                external
              >
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </Magnetic>
            <Magnetic intensity={0.15}>
              <Button variant="secondary" size="lg" onClick={handleScrollToContact}>
                Contact Me
              </Button>
            </Magnetic>
          </motion.div>

          {/* Social icons */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-3"
          >
            {socialLinks.map((link) => {
              const Icon = socialIconMap[link.icon];
              return (
                <Magnetic key={link.label} intensity={0.2}>
                  <a
                    href={link.href}
                    target={link.icon !== 'email' ? '_blank' : undefined}
                    rel={link.icon !== 'email' ? 'noopener noreferrer' : undefined}
                    className="p-3 rounded-xl text-text-muted hover:text-accent-primary hover:bg-white/[0.06] border border-transparent hover:border-white/[0.1] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary block"
                    aria-label={link.label}
                  >
                    <Icon className="w-5 h-5" />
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
