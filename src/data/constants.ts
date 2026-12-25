// Personal information — single source of truth
export const PERSONAL = {
  name: 'Harshvardhan Sawant',
  fullName: 'Harshvardhan Uttam Sawant',
  firstName: 'Harshvardhan',
  headline: 'Software Developer',
  tagline: 'I work full-time as a Software Developer Intern at Glaze Rocks Pvt. Ltd. and part-time as an AI Full Stack Developer at Guru AI Technologies. I build web and mobile apps, develop backend systems, and integrate APIs.',
  summary: 'He works full-time as a Software Developer Intern at Glaze Rocks Pvt. Ltd. and part-time remotely as an AI Full Stack Developer at Guru AI Technologies. He builds full-stack web and mobile applications, develops backend systems, and integrates APIs.',
  email: 'sawantharsh2022@gmail.com',
  phone: '+91 9322758958',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to Selected Opportunities',
  resumeUrl: '/HARSHVARDHAN_SAWANT.pdf',
  currentFocus: 'Full-Stack Web & Mobile Application Development',
} as const;

export const SOCIAL = {
  github: 'https://github.com/harshvardhan2709',
  linkedin: 'https://www.linkedin.com/in/harshvardhan-sawant-86656b266/',
  email: `mailto:${PERSONAL.email}`,
  phone: `tel:${PERSONAL.phone.replace(/\s+/g, '')}`,
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SECTION_IDS = NAV_ITEMS.map(item => item.id);

