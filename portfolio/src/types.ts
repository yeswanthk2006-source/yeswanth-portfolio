export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  techGroup?: string;
  githubUrl?: string; // we'll use solid placeholders for GitHub
  liveUrl?: string;
  glowColor: string; // e.g., 'cyan', 'purple', 'emerald'
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  details: string[];
  type: 'offline' | 'online';
  tech: string[];
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  credUrl?: string;
  badgeType: 'ai' | 'cloud' | 'quantum';
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  date?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  gpa: string;
  achievements?: string[];
  location?: string;
}

export interface Skill {
  name: string;
  level: number; // percentage
  status: 'Master' | 'Advanced' | 'Exploring' | 'Basics';
  category: 'core' | 'framework' | 'other';
  color: string; // Tailwind class color for glow e.g. "from-cyan-400 to-blue-500"
}

export interface BotMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}
