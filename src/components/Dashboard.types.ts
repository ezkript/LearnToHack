import { Month } from '../data/curriculum.types';
import { UpdateProgressFunction, UpdateWeekProgressFunction } from '../App.types';

export interface DashboardProps {
  curriculum: Month[];
  updateProgress: UpdateProgressFunction;
  updateWeekProgress: UpdateWeekProgressFunction;
}

export interface CurrentWeek {
  month: Month;
  week: Month['weeks'][0];
}

export interface MonthStats {
  totalTopics: number;
  completedTopics: number;
  completedWeeks: number;
}
