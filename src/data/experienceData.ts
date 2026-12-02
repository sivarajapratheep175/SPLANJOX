export interface StartupProject {
  id: string;
  name: string;
  roleLabel: string;
  description: string;
  problemSolved: string;
  contribution: string;
  technologies: string[];
  screenshot?: string;
  screenshotAlt?: string;
  liveUrl?: string;
  statusNote: string;
}

export interface DesignProject {
  id: string;
  title: string;
  category:
    | 'Brand Identity'
    | 'UI/UX Design'
    | 'Graphic Design'
    | 'Social Media Design'
    | 'Web Design';
  description: string;
  tools: string[];
  clientOrOrganisation?: string;
  previewImage?: string;
  previewAlt?: string;
}

export const STARTUP_PROJECTS: StartupProject[] = [
  {
    id: 'startup-web-mvp',
    name: 'Early-Stage Venture — Web Platform & MVP Support',
    roleLabel: 'Technology & UI Contribution',
    description:
      'Supported an early-stage startup team in shaping their initial web product, user onboarding journey, and core interface architecture.',
    problemSolved:
      'The founding team needed a structured, usable digital presence and functional web prototype to validate their offering with early users without delays.',
    contribution:
      'Contributed responsive frontend engineering, user-flow layout structuring, and UI component implementation alongside the startup founders.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    statusNote: 'Private Beta · Details shared on request',
  },
  {
    id: 'startup-digital-operations',
    name: 'Emerging Startup — Digital Product & Workflow Support',
    roleLabel: 'Full-Stack & Creative Contribution',
    description:
      'Assisted a second startup initiative with practical software workflows, structured enquiry handling, and visual brand alignment.',
    problemSolved:
      'Manual enquiry coordination and fragmented digital touchpoints slowed down early client onboarding and product testing.',
    contribution:
      'Built modular frontend views, API validation workflows, and supporting brand visuals tailored to the team’s launch milestones.',
    technologies: ['Node.js', 'TypeScript', 'Express', 'UI Architecture'],
    statusNote: 'Active Collaboration · Confidentiality respected',
  },
];

export const DESIGN_PROJECTS: DesignProject[] = [
  {
    id: 'design-brand-identity',
    title: 'Modern Brand Identity & Logo System',
    category: 'Brand Identity',
    description:
      'Created a clean logo mark, structured colour palette, typography hierarchy, and brand usage guidelines for consistent visual recognition.',
    tools: ['Adobe Illustrator', 'Figma'],
    clientOrOrganisation: 'Startup & Business Identity Work',
  },
  {
    id: 'design-web-interface',
    title: 'Responsive Company Web Interface',
    category: 'Web Design',
    description:
      'Designed a structured, conversion-focused website layout balancing clear service hierarchy, accessible contrast, and mobile usability.',
    tools: ['Figma', 'Design Systems'],
    clientOrOrganisation: 'Digital Service Presentation',
  },
  {
    id: 'design-promotional-posters',
    title: 'Event & Promotional Poster Suite',
    category: 'Graphic Design',
    description:
      'Produced high-clarity posters, flyers, and announcement banners tailored for print and digital organisational outreach.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    clientOrOrganisation: 'Organisational & Community Campaigns',
  },
  {
    id: 'design-social-media-kit',
    title: 'Social Media Campaign Creative Pack',
    category: 'Social Media Design',
    description:
      'Developed cohesive post templates, typography grids, and announcement visuals to maintain a unified social media presence.',
    tools: ['Figma', 'Adobe Photoshop'],
    clientOrOrganisation: 'Business & Digital Marketing',
  },
  {
    id: 'design-app-uiux',
    title: 'Startup Product UI/UX Screen Flows',
    category: 'UI/UX Design',
    description:
      'Crafted intuitive onboarding screens, dashboard layouts, and reusable interface components focused on clarity and ease of use.',
    tools: ['Figma', 'Wireframing', 'Component Tokens'],
    clientOrOrganisation: 'Product Interface Engagement',
  },
];

export interface ExperienceStatItem {
  id: string;
  count: number;
  suffix: string;
  label: string;
  description: string;
}

export const EXPERIENCE_STATS: ExperienceStatItem[] = [
  {
    id: 'startups-supported',
    count: STARTUP_PROJECTS.length,
    suffix: '+',
    label: 'Startups Supported',
    description:
      'We have supported two startup projects through practical technology and creative contributions.',
  },
  {
    id: 'design-projects',
    count: DESIGN_PROJECTS.length,
    suffix: '+',
    label: 'Real-World Design Projects',
    description:
      'We have completed five real-world design projects for practical business and organisational requirements.',
  },
];
