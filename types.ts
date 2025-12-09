import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  delay?: number;
}

export interface PricingTierProps {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  borderColor?: string;
  glowColor?: string;
}

export interface SolutionPanelProps {
  id: number;
  title: string;
  description: string;
  active: boolean;
  onClick: () => void;
}
