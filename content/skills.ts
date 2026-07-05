import type { SkillCategory } from '@/types';

export const skills: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    items: ['C', 'Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web',
    label: 'Web',
    items: ['HTML', 'CSS'],
  },
  {
    id: 'database',
    label: 'Database',
    items: ['MySQL', 'MongoDB', 'Oracle'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Tools',
    items: ['Spring Boot', 'Git', 'GitHub', 'Postman'],
  },
  {
    id: 'core',
    label: 'Core Concepts',
    items: ['Data Structures', 'OOP', 'Operating Systems', 'Digital Forensics', 'Cyber Security'],
  },
  {
    id: 'learning',
    label: 'Currently Learning',
    items: ['Machine Learning', 'System Design'],
  },
];
