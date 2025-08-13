import { Month, TopicType } from '../data/curriculum.types';
import { UpdateProgressFunction, UpdateWeekProgressFunction } from '../App.types';
import { LucideIcon } from 'lucide-react';

export interface WeekDetailProps {
  curriculum: Month[];
  updateProgress: UpdateProgressFunction;
  updateWeekProgress: UpdateWeekProgressFunction;
  monthId?: string;
  weekId?: string;
}

export type TopicIconMap = {
  [key in TopicType]?: LucideIcon;
}

export interface WeekDetailState {
  editingNotes: number | null;
  noteText: string;
}
