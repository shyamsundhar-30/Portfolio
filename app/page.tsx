import dynamic from 'next/dynamic';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgressBar } from '@/components/layout/ScrollProgressBar';
import { BackToTop } from '@/components/layout/BackToTop';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Education } from '@/components/sections/Education';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { Divider } from '@/components/ui/Divider';

const CursorGlow = dynamic(
  () => import('@/components/effects/CursorGlow').then((m) => ({ default: m.CursorGlow }))
);

const FloatingBlurLights = dynamic(
  () =>
    import('@/components/effects/FloatingBlurLights').then((m) => ({
      default: m.FloatingBlurLights,
    }))
);

export default function Home() {
  return (
    <>
      <CursorGlow />
      <FloatingBlurLights />
      <ScrollProgressBar />
      <Navbar />

      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Education />
        <Divider />
        <Projects />
        <Divider />
        <Skills />
        <Divider />
        <Experience />
        <Divider />
        <Certifications />
        <Divider />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
