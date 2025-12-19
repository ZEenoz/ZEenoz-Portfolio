
export enum Screen {
  BOOT = 'BOOT',
  DASHBOARD = 'DASHBOARD',
  ABOUT_ME = 'ABOUT_ME',
  ARCHIVE = 'ARCHIVE',
  CONTACT = 'CONTACT',
  PROJECT_DETAIL = 'PROJECT_DETAIL',
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  status: 'DEPLOYED' | 'MAINTENANCE' | 'BETA';
  imageUrl: string;
  secondaryImages: string[];
  role: string;
  timeline: string;
  client: string;
  missionBrief: string;
  sourceUrl?: string; // Link to GitHub or other source code
  demoUrl?: string;   // Link to live site
}

export interface Skill {
  name: string;
  level: number;
}
