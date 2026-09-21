export type UserRole = 'admin' | 'project_manager' | 'collaborator' | 'recruiter';

export interface Project {
  id: string;
  title: string;
  category: 'AI / ML' | 'Full-Stack' | 'IoT & Robotics' | 'Data Science';
  year: number;
  description: string;
  impact: string;
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  githubUrl?: string;
  liveDemoUrl?: string;
  highlights: string[];
  status: 'Production' | 'Prototype' | 'Completed';
  pmRating?: {
    feasibility: number;
    innovation: number;
    marketFit: number;
    approved: boolean;
    notes?: string;
  };
}

export interface TimelineYear {
  year: number;
  phase: string;
  title: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  learnings: string[];
  glowColor: string;
}

export interface ResumeData {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
  education: {
    degree: string;
    institution: string;
    duration: string;
    location: string;
    details: string[];
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  certifications: {
    name: string;
    issuer: string;
    year: string;
    verified: boolean;
  }[];
  experience: {
    role: string;
    company: string;
    duration: string;
    location: string;
    highlights: string[];
  }[];
  interests: string[];
}

export interface Collaborator {
  id: string;
  name: string;
  role: UserRole;
  avatarColor: string;
  cursor?: { x: number; y: number };
  activeSection: string;
  lastActive: string;
}

export type HorizonThemeId = 'golden_4k' | 'alpine_dawn' | 'azure_highland' | 'celestial_night';
export type CastingScale = 'high' | 'cinematic' | 'subtle';
export type CloudMotionSpeed = 'calm' | 'realistic' | 'swift' | 'paused';

export interface HorizonPreset {
  id: HorizonThemeId;
  name: string;
  tagline: string;
  description: string;
  image: string;
  fallbackImage: string;
  sunPosition: { x: number; y: number }; // percentage from left/top
  castingRaysColor: string;
  castingGlowColor: string;
  accentColor: string;
  accentGlow: string;
  accentName: string;
  navBorder: string;
  cardBg: string;
  // Light theme tokens tailored to applied background
  lightAtmosphereGradient: string;
  lightCardBg: string;
  lightBadgeBg: string;
  lightBadgeText: string;
  lightButtonGradient: string;
  lightSectionBorder: string;
  lightHighlightColor: string;
}

// Backward compatibility alias
export type ClimateThemeId = HorizonThemeId;
export type RegionalWeatherPreset = HorizonPreset;
