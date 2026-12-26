export type Screenshot = {
  src: string;
  description: string;
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  problem: string;
  role: string;
  tradeoff: string;
  result: string;
  screenshot?: Screenshot;
  liveUrl?: string;
};
