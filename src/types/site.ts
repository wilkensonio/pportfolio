export type SiteLink = {
  label: string;
  href?: string;
};

export type Site = {
  name: string;
  tagline: string;
  links: SiteLink[];
};
