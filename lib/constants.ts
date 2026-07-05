import type { NavLink } from '@/types';

export const SITE_URL = 'https://shyamsundhar.dev'; // TODO: update before deployment

export const SECTION_IDS = {
  home: 'home',
  about: 'about',
  education: 'education',
  projects: 'projects',
  skills: 'skills',
  experience: 'experience',
  certifications: 'certifications',
  contact: 'contact',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', sectionId: SECTION_IDS.home },
  { label: 'About', href: '#about', sectionId: SECTION_IDS.about },
  { label: 'Education', href: '#education', sectionId: SECTION_IDS.education },
  { label: 'Projects', href: '#projects', sectionId: SECTION_IDS.projects },
  { label: 'Skills', href: '#skills', sectionId: SECTION_IDS.skills },
  { label: 'Experience', href: '#experience', sectionId: SECTION_IDS.experience },
  { label: 'Certifications', href: '#certifications', sectionId: SECTION_IDS.certifications },
  { label: 'Contact', href: '#contact', sectionId: SECTION_IDS.contact },
];

export const METADATA = {
  title: 'Shyam Sundhar J | Software Developer & Cybersecurity Enthusiast',
  description:
    'Portfolio of Shyam Sundhar J — Computer Science Engineering student specializing in Backend Development, Cybersecurity, System Design, and Software Engineering.',
  keywords: [
    'Shyam Sundhar J',
    'Software Developer',
    'Backend Developer',
    'Cybersecurity',
    'System Design',
    'Computer Science',
    'SSN College',
    'Portfolio',
  ],
} as const;
