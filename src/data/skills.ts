export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Development',
    icon: 'layout',
    skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Material UI', 'Vite'],
  },
  {
    title: 'Backend Development & APIs',
    icon: 'server',
    skills: ['Node.js', 'Express.js', 'Python', 'RESTful APIs', 'JWT Authentication', 'MVC Architecture', 'Java Backend Fundamentals', 'Django (basic familiarity)'],
  },
  {
    title: 'Mobile Development',
    icon: 'smartphone',
    skills: ['React Native', 'Expo', 'NativeWind', 'Zustand'],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: ['MongoDB', 'Mongoose', 'MySQL', 'SQLite', 'Oracle'],
  },
  {
    title: 'Programming Languages',
    icon: 'terminal',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'],
  },
  {
    title: 'Developer Tools',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'Postman', 'Axios'],
  },
  {
    title: 'AI / GenAI',
    icon: 'cpu',
    skills: ['LLM API Integration', 'Groq', 'Llama 3.3', 'Prompt Engineering'],
  },
  {
    title: 'Blockchain & Web3',
    icon: 'link',
    skills: ['Solidity (ERC-1155)', 'Hardhat', 'IPFS'],
  },
  {
    title: 'Core Concepts',
    icon: 'blocks',
    skills: ['OOP', 'DBMS', 'Database Design', 'SDLC', 'Agile', 'DSA'],
  },
];

