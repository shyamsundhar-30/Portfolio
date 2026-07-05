'use client';

import { useEffect, useState, useCallback } from 'react';
import { SECTION_IDS } from '@/lib/constants';

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<string>(SECTION_IDS.home);

  const handleScroll = useCallback(() => {
    const sectionIds = Object.values(SECTION_IDS);
    const scrollY = window.scrollY + window.innerHeight / 3;

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(sectionIds[i]);
      if (el && el.offsetTop <= scrollY) {
        setActiveSection(sectionIds[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Initial scroll position setup
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return activeSection;
}
