export const sectionIds = ['hero', 'experience', 'projects', 'skills', 'background', 'connect'] as const;

export type SectionId = (typeof sectionIds)[number];

export type NavItem = {
  href: string;
  id: SectionId;
  label: string;
};

export const navItems: NavItem[] = [
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#background', id: 'background', label: 'About' },
  { href: '#connect', id: 'connect', label: 'Contact' }
];

export const heroSignal = [
  'Agentic workflows',
  'Arabic NLP',
  'Computer vision',
  'CUDA + HPC',
  'Systems design'
];

export const RESUME_PATH = '/Abdussamad-Farooq-Saeed-Resume.pdf';
