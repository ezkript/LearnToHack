import { Month } from './data/curriculum.types';

export interface AppProps {}

export interface AppState {
  progressData: Month[];
}

export type UpdateProgressFunction = (
  monthId: number, 
  weekId: number, 
  topicId: number, 
  completed: boolean, 
  notes?: string
) => void;

export type UpdateWeekProgressFunction = (
  monthId: number, 
  weekId: number, 
  completed: boolean
) => void;
