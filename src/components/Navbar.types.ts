import { Month } from '../data/curriculum.types';
import { LucideIcon } from 'lucide-react';

export interface NavbarProps {
  curriculum: Month[];
}

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
}
