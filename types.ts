export enum Division {
  MARKETING = 'MARKETING',
  SOFTWARE = 'SOFTWARE'
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: string | number;
  title: string;
  category: string;
  image: string;
  division?: Division;
  client?: string;
  year?: string;
  description?: string;
  tags?: string[];
  stats?: { label: string; value: string }[];
  gallery?: string[];
  liveUrl?: string;
}