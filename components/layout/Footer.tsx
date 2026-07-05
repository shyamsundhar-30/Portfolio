import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Magnetic } from '@/components/effects/Magnetic';
import { socialLinks } from '@/content/social';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: Mail,
} as const;

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-bg-secondary/50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Credit */}
          <div className="text-center md:text-left">
            <p className="text-sm text-text-muted">
              Designed & Developed by{' '}
              <span className="text-text font-medium">Shyam Sundhar J</span>
            </p>
            <p className="text-xs text-text-muted/60 mt-1 font-mono">
              Built with Next.js · TypeScript · Tailwind CSS · Framer Motion
            </p>
          </div>

          {/* Right: Social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <Magnetic key={link.label} intensity={0.2}>
                  <a
                    href={link.href}
                    target={link.icon !== 'email' ? '_blank' : undefined}
                    rel={link.icon !== 'email' ? 'noopener noreferrer' : undefined}
                    className="p-2.5 rounded-xl text-text-muted hover:text-accent-primary hover:bg-white/[0.04] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary block"
                    aria-label={link.label}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </a>
                </Magnetic>
              );
            })}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/[0.04] text-center">
          <p className="text-xs text-text-muted/40 font-mono">
            © {new Date().getFullYear()} Shyam Sundhar J. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
