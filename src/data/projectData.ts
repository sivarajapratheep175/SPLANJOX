export interface SelectedProject {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  href?: string;
}

export const SELECTED_PROJECTS: readonly SelectedProject[] = [];
