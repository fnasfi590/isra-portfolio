import { Project, Service, Skill, Experience, Testimonial, Video } from './types';

const videoFiles = [
  '0211.mp4',
  '0311(1).mp4',
  '0325.mp4',
  '0416.mp4',
  '0417.mp4',
  '0418.mp4',
  '0420.mp4',
  '0511bbb q.mp4',
  '1015.mp4',
  '1025(2).mp4',
  '1029(2).mp4',
  '1101.mp4',
  '1212 (1).mp4',
  'BAYA .mp4',
  'bayouta.mp4',
  'DT-159.mp4',
  'finisco.mp4',
  'LAMPE 3.mp4',
  'outi.mp4',
  'ugc.mp4'
];

export const VIDEOS: Video[] = videoFiles.map((fileName, i) => ({
  id: `v${i + 1}`,
  title: fileName.split('.')[0].replace(/[-_()]/g, ' '),
  description: `Creative video project ${fileName} showcasing visual storytelling and marketing concepts.`,
  thumbnailUrl: `https://images.unsplash.com/photo-${1550000000000 + i * 10000}?auto=format&fit=crop&q=80&w=600`, 
  videoUrl: `/isra/portfolio/${fileName}`,
  duration: '0:30'
}));

export const SKILLS: Skill[] = [
  { name: 'Digital Marketing', category: 'marketing' },
  { name: 'Social Media Campaigns', category: 'marketing' },
  { name: 'Marketing Research', category: 'marketing' },
  { name: 'Content Creation', category: 'content' },
  { name: 'TikTok Content', category: 'content' },
  { name: 'Visual Storytelling', category: 'content' },
  { name: 'Brand Strategy', category: 'strategy' },
  { name: 'Campaign Development', category: 'strategy' },
  { name: 'Brand Positioning', category: 'strategy' },
  { name: 'Customer Experience', category: 'strategy' },
  { name: 'Facebook Marketing', category: 'platforms' },
  { name: 'Instagram Marketing', category: 'platforms' },
  { name: 'Creative Advertising', category: 'content' },
  { name: 'Arabic/French Comm', category: 'content' }
];

export const SERVICES: Service[] = [
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    description: 'Creating engaging campaigns and promotional strategies for modern brands to boost visibility.',
    icon: 'smartphone'
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description: 'Developing creative, short-form content and storytelling for Facebook, Instagram, and TikTok.',
    icon: 'monitor'
  },
  {
    id: 'brand-communication',
    title: 'Brand Communication',
    description: 'Helping businesses improve audience engagement and digital visibility across all platforms.',
    icon: 'palette'
  },
  {
    id: 'campaign-strategy',
    title: 'Campaign Strategy',
    description: 'Building seasonal, product-focused marketing concepts and innovative promotional ideas.',
    icon: 'pie-chart'
  },
  {
    id: 'creative-advertising',
    title: 'Creative Advertising',
    description: 'Designing innovative promotional ideas and visual storytelling campaigns tailored for target audiences.',
    icon: 'layout'
  },
  {
    id: 'brand-innovation',
    title: 'Brand Innovation',
    description: 'Supporting businesses with modern branding and digital transformation strategies to stay ahead.',
    icon: 'database'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'egm-campaigns',
    title: 'Marketing & Social Media Campaigns for EGM.tn',
    description: 'Worked on developing promotional content and digital marketing ideas for EGM.tn, including Facebook campaigns, seasonal promotions, and product marketing strategies for hardware and industrial equipment products.',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=1600',
    technologies: ['Facebook Marketing', 'Canva', 'Content Strategy', 'Social Media Communication'],
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos'
  },
  {
    id: 'cowman-brand',
    title: 'Academic Brand Innovation Project - COWMAN',
    description: 'Collaborated on a graduation project titled: "Quand la mode rencontre la tech : COWMAN se réinvente". Focused on modernizing the Tunisian fashion brand COWMAN through digital transformation and innovative customer experience.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600',
    technologies: ['Brand Strategy', 'Marketing Research', 'Communication Strategy'],
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos'
  },
  {
    id: 'content-creation',
    title: 'Content Creation & Digital Communication',
    description: 'Created promotional content, advertising captions, and social media campaign ideas for local businesses and digital platforms. Specialized in product storytelling and bilingual communication.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1600',
    technologies: ['Facebook', 'TikTok', 'Instagram', 'Bilingual Content'],
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    role: 'Digital Communication Specialist',
    company: 'Independent Professional',
    duration: '2023 - Present',
    description: 'Developing comprehensive social media strategies and engaging content customized for Tunisian and international audiences.'
  },
  {
    id: 'exp2',
    role: 'Marketing Campaign Developer',
    company: 'EGM.tn',
    duration: '2022 - 2023',
    description: 'Led digital promotions, product photography concepts, and targeted Facebook advertising campaigns to drive e-commerce sales.'
  },
  {
    id: 'exp3',
    role: 'Brand Innovation Researcher',
    company: 'Academic Project - COWMAN',
    duration: '2021 - 2022',
    description: 'Conducted in-depth market research and proposed a modern digital transformation strategy for a local fashion brand.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Karim Ben Ammar',
    role: 'Marketing Director',
    company: 'EGM.tn',
    text: "Isra completely revitalized our social media approach. Her campaigns for our seasonal promotions drove unprecedented engagement and directly impacted our online sales.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Yassine Trabelsi',
    role: 'Founder',
    company: 'StartupTech Tunisia',
    text: "Isra has a rare talent for blending creativity with real marketing strategy. Her bilingual content resonates perfectly with our target audience across Facebook and Instagram.",
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't3',
    name: 'Nermine Mansour',
    role: 'Creative Lead',
    company: 'DesignWorks',
    text: "Her approach to brand innovation is incredibly modern and insightful. Isra understands exactly how to engage users through authentic storytelling and creative advertising.",
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  }
];
