import { Month, TopicType } from '../data/curriculum.types';
import { UpdateProgressFunction, UpdateWeekProgressFunction } from '../App.types';
import { LucideIcon } from 'lucide-react';

export interface CurriculumProps {
  curriculum: Month[];
  updateProgress: UpdateProgressFunction;
  updateWeekProgress: UpdateWeekProgressFunction;
}

export type TopicIconMap = {
  [key in TopicType]?: LucideIcon;
}
