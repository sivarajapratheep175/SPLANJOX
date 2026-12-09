export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  profileImage?: string;
  isPlaceholder: boolean;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 'testimonial-placeholder-1',
    name: 'Customer name',
    role: 'Role',
    company: 'Company',
    feedback: 'Approved customer feedback will appear here.',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-placeholder-2',
    name: 'Customer name',
    role: 'Role',
    company: 'Company',
    feedback: 'A second verified testimonial can be added here.',
    isPlaceholder: true,
  },
];

export type UpdateCategory = 'NEW' | 'UPDATE' | 'COMING SOON';

export interface CompanyUpdate {
  id: string;
  title: string;
  description: string;
  publicationDate: string | null;
  category: UpdateCategory;
  isPlaceholder: boolean;
}

export const COMPANY_UPDATES: readonly CompanyUpdate[] = [
  {
    id: 'project-news',
    title: 'Project news',
    description: 'Verified project milestones will be shared here when ready.',
    publicationDate: null,
    category: 'COMING SOON',
    isPlaceholder: true,
  },
  {
    id: 'product-news',
    title: 'Product news',
    description: 'Product launches and releases will be announced here.',
    publicationDate: null,
    category: 'COMING SOON',
    isPlaceholder: true,
  },
  {
    id: 'company-announcements',
    title: 'Company announcements',
    description: 'Official SPLANJOX announcements will be posted here.',
    publicationDate: null,
    category: 'COMING SOON',
    isPlaceholder: true,
  },
];

export interface VerifiedPartner {
  id: string;
  name: string;
  logo: string;
  website?: string;
  verified: boolean;
}

export const VERIFIED_PARTNERS: readonly VerifiedPartner[] = [];
