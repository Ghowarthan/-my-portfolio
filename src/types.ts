// types.ts

export interface ProfileBanner {
  backgroundImage: { url: string };
  headline: string;
  resumeLink: {
    url: string;
  };
  linkedinLink: string;
  profileSummary: string;
}

export interface WorkPermit {
  visaStatus: string;
  expiryDate: Date;
  summary: string;
  additionalInfo: string;
}

export interface TimelineItem {
  timelineType: 'work' | 'education';
  name: string;
  title: string;
  techStack: string;
  summaryPoints: string[];
  dateRange: string;
}

export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export interface Project {
  title: string;
  description: string;
  /** Comma-separated list, e.g. "Python, OpenCV, ROS 2" */
  techUsed: string;
  /** Must match one of the names in `projectCategories` (staticData.ts) */
  category: string;
  status: ProjectStatus;
  /** Optional photo. Projects without one get a generated title card. */
  image?: { url: string };
  /** Optional icon key for the generated title card (see Projects.tsx `cardIcons`) */
  icon?: string;
  /** Optional course tag, e.g. "RAS 545 · Lab 3" */
  course?: string;
  /** Optional link to a repo, report or demo video */
  link?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  issuedDate: string;
  link: string;
  iconName: string;
}

export interface ContactMe {
  profilePicture: { url: string };
  name: string;
  title: string;
  summary: string;
  companyUniversity: string;
  linkedinLink: string;
  email: string;
  phoneNumber: string;
}

export interface Skill { 
  name: string;
  category: string;
  description: string;
  icon: string;
}
