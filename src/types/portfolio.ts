export type SkillGroupId = 'analytics-bi' | 'programming-dev';

export interface SkillCategory {
  id: string;
  name: string;
  group: SkillGroupId;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterKey: 'analytics' | 'database';
  technologies: string[];
  description: string;
  contributions: string[];
  visualType: 'airline-analytics' | 'airline-database';
  /**
   * Leave empty ('') until your real GitHub repository URL is ready.
   * Never invent placeholder URLs—when empty, the UI shows a "Coming Soon" state.
   */
  githubUrl: string;
  /**
   * Leave empty ('') if no live deployment is hosted.
   * When empty, the Live Demo button is hidden cleanly.
   */
  liveDemoUrl: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  date: string;
  workMode: string;
  description: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  level: string;
}

export interface ManualGitHubRepo {
  name: string;
  description: string;
  language: string;
  url: string;
}

export interface PortfolioConfig {
  brandLogo: string;
  fullName: string;
  shortName: string;
  headline: string;
  subheading: string;
  availabilityLabel: string;
  heroIntro: string;
  rotatingRoles: string[];
  location: string;
  contact: {
    email: string;
  };
  social: {
    /**
     * Set your GitHub username (or set VITE_GITHUB_USERNAME in .env) to fetch live public repositories.
     * Leave empty ('') if you prefer manual project/repository links below.
     */
    githubUsername: string;
    /**
     * Full GitHub profile URL (e.g., 'https://github.com/your-username').
     * Automatically derived from githubUsername if left empty and githubUsername is set.
     */
    githubUrl: string;
    /**
     * Optional manual repository links to display when GitHub API is not configured or unavailable.
     */
    manualRepositories: ManualGitHubRepo[];
    /**
     * Full LinkedIn profile URL (e.g., 'https://www.linkedin.com/in/your-profile').
     * Leave empty ('') until you add your real LinkedIn URL.
     */
    linkedinUrl: string;
  };
  about: {
    paragraphs: string[];
    highlights: {
      title: string;
      description: string;
    }[];
  };
  skillGroups: {
    id: SkillGroupId;
    label: string;
    summary: string;
  }[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
}
