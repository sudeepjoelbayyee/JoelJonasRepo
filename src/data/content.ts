export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  services: string[];
}

export const capabilities: CapabilityItem[] = [
  {
    number: '01',
    title: 'Creative Production',
    description:
      'We create compelling digital content built around strong storytelling, visual identity and platform-native formats.',
    services: [
      'Video Editing',
      'Short-form Content',
      'Cinematic Storytelling',
      'Visual Storytelling',
      'Creative Concepts',
      'Promotional Content',
      'Content Repurposing',
    ],
  },
  {
    number: '02',
    title: 'Content & YouTube',
    description:
      'We help organizations build a more strategic and effective presence on YouTube and other content platforms.',
    services: [
      'YouTube Strategy',
      'Channel Management',
      'SEO',
      'Content Planning',
      'Publishing',
      'Optimization',
      'Audience Development',
    ],
  },
  {
    number: '03',
    title: 'Social & Digital',
    description:
      'We develop and manage content systems that help organizations communicate consistently across digital platforms.',
    services: [
      'Social Strategy',
      'Content Calendars',
      'Platform Management',
      'Social Content',
      'Community Engagement',
      'Campaign Execution',
    ],
  },
  {
    number: '04',
    title: 'Analytics & Growth',
    description:
      'We use audience and performance data to understand what is working, identify opportunities and continuously improve content.',
    services: [
      'Performance Analysis',
      'Audience Insights',
      'Growth Strategy',
      'Content Optimization',
      'Reporting',
      'Experimentation',
    ],
  },
];

export interface Principle {
  number: string;
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Focused',
    description: 'You work directly with the people responsible for the work.',
  },
  {
    number: '02',
    title: 'Integrated',
    description: 'Creative and digital strategy are developed together.',
  },
  {
    number: '03',
    title: 'Experienced',
    description: 'We have built and managed a large digital media platform ourselves.',
  },
  {
    number: '04',
    title: 'Flexible',
    description: 'We can work alongside an existing team or operate as an external digital function.',
  },
  {
    number: '05',
    title: 'Long-Term',
    description: 'We are interested in meaningful ongoing partnerships, not just isolated deliverables.',
  },
];

export interface EngagementModel {
  title: string;
  description: string;
}

export const engagementModels: EngagementModel[] = [
  {
    title: 'Project',
    description: 'For defined campaigns and initiatives.',
  },
  {
    title: 'Retainer',
    description: 'For ongoing monthly digital support.',
  },
  {
    title: 'Long-Term Contract',
    description: 'For organizations looking for an external digital media and growth team.',
  },
  {
    title: 'Embedded Partnership',
    description: 'For companies that want us to work closely with their internal team.',
  },
];

export interface Industry {
  title: string;
  description: string;
}

export const industries: Industry[] = [
  { title: 'Media & Entertainment', description: 'Content-driven brands and platforms.' },
  { title: 'Technology & Startups', description: 'Companies building audience and reach.' },
  { title: 'Faith & Mission', description: 'Organizations with a message to share.' },
  { title: 'Education', description: 'Educators and EdTech platforms.' },
  { title: 'Consumer Brands', description: 'Brands connecting with audiences.' },
  { title: 'Organizations & Nonprofits', description: 'Mission-driven organizations.' },
];

export const processSteps = [
  'Idea',
  'Strategy',
  'Creative',
  'Publish',
  'Distribute',
  'Analyze',
  'Optimize',
  'Grow',
];

export const workflowSteps = [
  { number: '01', title: 'Understand', description: 'We listen to your goals, audience and context.' },
  { number: '02', title: 'Define', description: 'We establish scope, objectives and success metrics.' },
  { number: '03', title: 'Create', description: 'We produce creative content aligned with strategy.' },
  { number: '04', title: 'Publish', description: 'We publish and distribute across platforms.' },
  { number: '05', title: 'Measure', description: 'We track performance and gather insights.' },
  { number: '06', title: 'Optimize', description: 'We refine and improve continuously.' },
];

export const capabilityFlow = [
  'Strategy',
  'Creative',
  'Production',
  'Publishing',
  'Distribution',
  'Measurement',
  'Optimization',
];

export const howWeWorkPrinciples = [
  { title: 'Direct', description: 'You work directly with the founders — no layers, no handoffs.' },
  { title: 'Collaborative', description: 'We integrate with your team and existing processes.' },
  { title: 'Data-informed', description: 'Every creative decision is backed by audience insight.' },
  { title: 'Long-term', description: 'We invest in sustained partnerships over quick wins.' },
  { title: 'Flexible', description: 'We adapt our approach to your objectives and constraints.' },
];
