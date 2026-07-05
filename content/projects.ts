import type { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'personal-finance-tracker',
    title: 'Personal Finance Tracker',
    subtitle: 'Java Desktop App',
    description:
      'Console-based personal finance manager using OOP, Collections, and file persistence to track income, expenses, budgets, and savings goals across sessions.',
    features: [
      'Income & expense tracking with categorization',
      'Budget management with threshold alerts',
      'Savings goal tracking across sessions',
      'Persistent file-based data storage',
    ],
    tech: ['Java', 'OOP', 'Collections', 'File Handling'],
    githubUrl: 'https://github.com/shyamsundhar-30/Personal-Finance-Tracker',
  },
  {
    slug: 'educore',
    title: 'EduCore',
    subtitle: 'Student Information Management Platform',
    description:
      'Full-stack, modular student administration platform for managing records, courses, and academic workflows; built for scalability and maintainability.',
    features: [
      'Student record CRUD operations',
      'Course & enrollment management',
      'Academic workflow automation',
      'Modular, scalable architecture',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Database Integration'],
    githubUrl: 'https://github.com/shyamsundhar-30/Student-Management-System',
  },
  {
    slug: 'electra',
    title: 'Electra',
    subtitle: 'Election and Voting Operations System',
    description:
      'Secure web-based election management platform handling candidate registration, voter management, and election workflows with Python + database integration.',
    features: [
      'Candidate registration & management',
      'Voter authentication & management',
      'Election workflow orchestration',
      'Secure database-backed operations',
    ],
    tech: ['Python', 'HTML', 'CSS', 'Database'],
    githubUrl: 'https://github.com/shyamsundhar-30/Election-Management-System',
  },
];
