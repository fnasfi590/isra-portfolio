export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
};

export type Video = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl?: string;
  videoUrl: string;
  duration?: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Skill = {
  name: string;
  category: 'marketing' | 'content' | 'strategy' | 'platforms';
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
};
