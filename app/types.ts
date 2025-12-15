import { LucideIcon } from 'lucide-react';

export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  PORTFOLIO = 'portfolio',
  BLOG = 'blog',
  CONTACT = 'contact'
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  description: string;
  tags: string[];
  image: string;
}