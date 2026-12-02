export interface ExperienceStatItem {
  id: string;
  count: number;
  suffix: string;
  label: string;
}

export const EXPERIENCE_STATS: ExperienceStatItem[] = [
  {
    id: 'startups-supported',
    count: 2,
    suffix: '+',
    label: 'Startup Projects Supported',
  },
  {
    id: 'design-projects',
    count: 5,
    suffix: '+',
    label: 'Design Projects Completed',
  },
];
