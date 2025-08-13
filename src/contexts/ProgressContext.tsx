'use client'

import React, { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react';
import { curriculum } from '../data/curriculum';
import { apiClient } from '../lib/api-client';
import { useAuth } from './AuthContext';

// Tipos
interface ProgressState {
  curriculum: typeof curriculum;
  isOnline: boolean;
  isLoading: boolean;
  error: string | null;
}

type ProgressAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_ONLINE_STATUS'; payload: boolean }
  | { type: 'LOAD_PROGRESS'; payload: any[] }
  | { type: 'UPDATE_TOPIC'; payload: { monthId: number; weekId: number; topicId: number; completed: boolean; notes?: string } }
  | { type: 'UPDATE_WEEK'; payload: { monthId: number; weekId: number; completed: boolean } }
  | { type: 'CLEAR_ERROR' };

const initialState: ProgressState = {
  curriculum,
  isOnline: navigator.onLine,
  isLoading: false,
  error: null,
};

function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_ONLINE_STATUS':
      return { ...state, isOnline: action.payload };
    
    case 'UPDATE_TOPIC': {
      const { monthId, weekId, topicId, completed, notes } = action.payload;
      const updatedCurriculum = state.curriculum.map(month =>
        month.id === monthId
          ? {
              ...month,
              weeks: month.weeks.map(week =>
                week.id === weekId
                  ? {
                      ...week,
                      topics: week.topics.map(topic =>
                        topic.id === topicId
                          ? { ...topic, completed, notes: notes !== undefined ? notes : topic.notes }
                          : topic
                      ),
                    }
                  : week
              ),
            }
          : month
      );
      return { ...state, curriculum: updatedCurriculum };
    }
    
    case 'UPDATE_WEEK': {
      const { monthId, weekId, completed } = action.payload;
      const updatedCurriculum = state.curriculum.map(month =>
        month.id === monthId
          ? {
              ...month,
              weeks: month.weeks.map(week =>
                week.id === weekId
                  ? {
                      ...week,
                      completed,
                      topics: week.topics.map(topic => ({ ...topic, completed })),
                    }
                  : week
              ),
            }
          : month
      );
      return { ...state, curriculum: updatedCurriculum };
    }
    
    case 'LOAD_PROGRESS': {
      const progressData = action.payload;
      let updatedCurriculum = [...state.curriculum];
      
      progressData.forEach((item: any) => {
        const month = updatedCurriculum.find(m => m.id === item.month_id);
        if (month) {
          const week = month.weeks.find(w => w.id === item.week_id);
          if (week) {
            const topic = week.topics.find(t => t.id === item.topic_id);
            if (topic) {
              topic.completed = item.completed;
              topic.notes = item.notes;
            }
          }
        }
      });
      
      return { ...state, curriculum: updatedCurriculum };
    }
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    default:
      return state;
  }
}

interface ProgressContextType {
  state: ProgressState;
  updateTopic: (monthId: number, weekId: number, topicId: number, completed: boolean, notes?: string) => void;
  updateWeek: (monthId: number, weekId: number, completed: boolean) => void;
  initializeApp: () => Promise<void>;
  clearError: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress debe ser usado dentro de un ProgressProvider');
  }
  return context;
};

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(progressReducer, initialState);
  const { user, isAuthenticated } = useAuth();
  const [isInitialized, setIsInitialized] = useState(false);

  // Manejar cambios de conectividad
  useEffect(() => {
    const handleOnline = () => dispatch({ type: 'SET_ONLINE_STATUS', payload: true });
    const handleOffline = () => dispatch({ type: 'SET_ONLINE_STATUS', payload: false });

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Resetear inicialización cuando el usuario cambie
  useEffect(() => {
    setIsInitialized(false);
  }, [user?.id]);

  const initializeApp = useCallback(async () => {
    // Evitar múltiples inicializaciones
    if (isInitialized || state.isLoading) {
      return;
    }

    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });

    try {
      if (state.isOnline && isAuthenticated && user) {
        // Cargar progreso
        const progressResponse = await apiClient.getProgress(user.id);
        if (progressResponse.success && progressResponse.data?.progress) {
          dispatch({ type: 'LOAD_PROGRESS', payload: progressResponse.data.progress });
        }
      }
      
      setIsInitialized(true);
    } catch (error) {
      console.error('Error initializing app:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Error al cargar datos' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [isInitialized, state.isLoading, state.isOnline, isAuthenticated, user, dispatch]);

  const updateTopic = async (monthId: number, weekId: number, topicId: number, completed: boolean, notes?: string) => {
    dispatch({ type: 'UPDATE_TOPIC', payload: { monthId, weekId, topicId, completed, notes } });

    if (state.isOnline && isAuthenticated && user) {
      try {
        const response = await apiClient.updateProgress(user.id, monthId, weekId, topicId, completed, notes);
        if (!response.success) {
          console.error('Error updating topic:', response.error);
          dispatch({ type: 'SET_ERROR', payload: 'Error al guardar progreso' });
        } else {
          // Limpiar error si la operación fue exitosa
          dispatch({ type: 'CLEAR_ERROR' });
        }
      } catch (error) {
        console.error('Error updating topic:', error);
        dispatch({ type: 'SET_ERROR', payload: 'Error de conexión' });
      }
    }
  };

  const updateWeek = async (monthId: number, weekId: number, completed: boolean) => {
    dispatch({ type: 'UPDATE_WEEK', payload: { monthId, weekId, completed } });

    if (state.isOnline && isAuthenticated && user) {
      try {
        // Actualizar todos los temas de la semana
        const week = state.curriculum.find(m => m.id === monthId)?.weeks.find(w => w.id === weekId);
        if (week) {
          for (const topic of week.topics) {
            const response = await apiClient.updateProgress(user.id, monthId, weekId, topic.id, completed);
            
            if (!response.success) {
              dispatch({ type: 'SET_ERROR', payload: `Error al guardar progreso: ${response.error}` });
              return; // Salir del bucle si hay error
            }
          }
          
          // Limpiar error si la operación fue exitosa
          dispatch({ type: 'CLEAR_ERROR' });
        } else {
          dispatch({ type: 'SET_ERROR', payload: 'Semana no encontrada' });
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Error de conexión al guardar progreso' });
      }
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: ProgressContextType = {
    state,
    updateTopic,
    updateWeek,
    initializeApp,
    clearError,
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};
