export type ResumeLink = { label: string; href: string };

export type Resume = {
  name: string;
  contact: {
    phone?: string;
    email: string;
    github?: string;
    linkedin?: string;
    location?: string;
  };
  education: {
    school: string;
    degree: string;
    location?: string;
    date?: string;
    coursework?: string[];
  }[];
  projects: {
    name: string;
    type?: string;
    links?: ResumeLink[];
    bullets: string[];
  }[];
  experience: {
    role: string;
    organization?: string;
    company: string;
    location?: string;
    date?: string;
    bullets: string[];
  }[];
  leadership: { name: string; bullets: string[] }[];
  skills: string[];
};
