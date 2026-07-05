import type { ProfileStat } from '@/types';

export const profile = {
  name: 'Shyam Sundhar J',
  headline: 'Shyam Sundhar J — Building Scalable Systems & Securing the Digital Frontier.',
  subtitle:
    'Computer Science Engineering student focused on Backend Development, Cybersecurity, Software Engineering, and System Design.',
  about: [
    'I am an aspiring software engineer passionate about building scalable backend systems, exploring cybersecurity and digital forensics, and designing reliable software architecture.',
    'Currently pursuing B.E. Computer Science and Engineering at SSN College of Engineering, I focus on writing clean, modular code and understanding the systems that power modern software — from databases and APIs to security protocols and system design patterns.',
    'When I\'m not coding, I\'m exploring machine learning concepts, contributing to college tech communities, and participating in hackathons to sharpen my problem-solving skills.',
  ],
  status: {
    currentFocus: 'Machine Learning, System Design',
    status: 'Online',
    location: 'Chennai, Tamil Nadu',
  },
} as const;

export const profileStats: ProfileStat[] = [
  { label: 'CGPA', value: 7.698, suffix: '' },
  { label: 'Projects', value: 3 },
  { label: 'Hackathons', value: 2 },
  { label: 'Certifications', value: 3 },
];
