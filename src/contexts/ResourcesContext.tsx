'use client'

import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import { apiClient } from '../lib/api-client';
import { useAuth } from './AuthContext';

// Tipos
interface CustomResource {
  id: string;
  title: string;
  url: string;
  description?: string;
}

interface ResourcesState {
  customResources: Record<string, CustomResource[]>;
  isOnline: boolean;
  isLoading: boolean;
  error: string | null;
}

type ResourcesAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_ONLINE_STATUS'; payload: boolean }
  | { type: 'SET_CUSTOM_RESOURCES'; payload: { monthId: number; weekId: number; resources: CustomResource[] } }
  | { type: 'LOAD_RESOURCES'; payload: { monthId: number; weekId: number; resources: CustomResource[] } }
  | { type: 'CLEAR_RESOURCES'; payload: { monthId: number; weekId: number } };

const initialState: ResourcesState = {
  customResources: {},
  isOnline: navigator.onLine,
  isLoading: false,
  error: null,
};

function resourcesReducer(state: ResourcesState, action: ResourcesAction): ResourcesState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_ONLINE_STATUS':
      return { ...state, isOnline: action.payload };
    
    case 'SET_CUSTOM_RESOURCES': {
      const { monthId, weekId, resources } = action.payload;
      const key = `${monthId}-${weekId}`;
      return {
        ...state,
        customResources: {
          ...state.customResources,
          [key]: resources,
        },
      };
    }
    
    case 'LOAD_RESOURCES': {
      const { monthId, weekId, resources } = action.payload;
      const key = `${monthId}-${weekId}`;
      return {
        ...state,
        customResources: {
          ...state.customResources,
          [key]: resources,
        },
      };
    }
    
    case 'CLEAR_RESOURCES': {
      const { monthId, weekId } = action.payload;
      const key = `${monthId}-${weekId}`;
      const newCustomResources = { ...state.customResources };
      delete newCustomResources[key];
      return {
        ...state,
        customResources: newCustomResources,
      };
    }
    
    default:
      return state;
  }
}

interface ResourcesContextType {
  state: ResourcesState;
  getWeekResources: (monthId: number, weekId: number) => CustomResource[];
  setCustomResources: (monthId: number, weekId: number, resources: CustomResource[]) => Promise<void>;
  loadWeekResources: (monthId: number, weekId: number) => Promise<void>;
  clearWeekResources: (monthId: number, weekId: number) => void;
}

const ResourcesContext = createContext<ResourcesContextType | undefined>(undefined);

export const useResources = () => {
  const context = useContext(ResourcesContext);
  if (context === undefined) {
    throw new Error('useResources debe ser usado dentro de un ResourcesProvider');
  }
  return context;
};

export const ResourcesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(resourcesReducer, initialState);
  const { user, isAuthenticated } = useAuth();
  const loadedWeeksRef = useRef<Set<string>>(new Set());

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

  // Resetear cuando el usuario cambie
  useEffect(() => {
    loadedWeeksRef.current = new Set();
    dispatch({ type: 'SET_CUSTOM_RESOURCES', payload: { monthId: 0, weekId: 0, resources: [] } });
  }, [user?.id]);

  const getWeekResources = useCallback((monthId: number, weekId: number): CustomResource[] => {
    const key = `${monthId}-${weekId}`;
    return state.customResources[key] || [];
  }, [state.customResources]);

  const loadWeekResources = useCallback(async (monthId: number, weekId: number) => {
    const weekKey = `${monthId}-${weekId}`;
    
    // Evitar cargar recursos múltiples veces para la misma semana
    if (loadedWeeksRef.current.has(weekKey)) {
      return;
    }
    
    if (state.isOnline && isAuthenticated && user) {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        dispatch({ type: 'SET_ERROR', payload: null });
        
        const response = await apiClient.getResources(user.id, monthId, weekId);
        if (response.success && response.data?.resources) {
          dispatch({
            type: 'LOAD_RESOURCES',
            payload: {
              monthId,
              weekId,
              resources: response.data.resources
            }
          });
          loadedWeeksRef.current.add(weekKey);
        } else {
          dispatch({ type: 'SET_ERROR', payload: 'Error al cargar recursos' });
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Error de conexión' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } else {
      dispatch({ type: 'SET_ERROR', payload: 'Sin conexión a internet' });
    }
  }, [state.isOnline, isAuthenticated, user, dispatch]);

  const setCustomResources = useCallback(async (monthId: number, weekId: number, resources: CustomResource[]) => {
    if (state.isOnline && isAuthenticated && user) {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        dispatch({ type: 'SET_ERROR', payload: null });
        
        const response = await apiClient.syncResources(user.id, monthId, weekId, resources);
        
        if (response.success) {
          dispatch({ type: 'SET_CUSTOM_RESOURCES', payload: { monthId, weekId, resources } });
        } else {
          dispatch({ type: 'SET_ERROR', payload: 'Error al guardar recursos en la base de datos' });
          throw new Error(response.error || 'Error al guardar recursos');
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Error al guardar recursos en la base de datos' });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } else {
      dispatch({ type: 'SET_CUSTOM_RESOURCES', payload: { monthId, weekId, resources } });
    }
  }, [state.isOnline, isAuthenticated, user, dispatch]);

  const clearWeekResources = useCallback((monthId: number, weekId: number) => {
    dispatch({ type: 'CLEAR_RESOURCES', payload: { monthId, weekId } });
    const weekKey = `${monthId}-${weekId}`;
    loadedWeeksRef.current.delete(weekKey);
  }, [dispatch]);

  const value: ResourcesContextType = {
    state,
    getWeekResources,
    setCustomResources,
    loadWeekResources,
    clearWeekResources,
  };

  return (
    <ResourcesContext.Provider value={value}>
      {children}
    </ResourcesContext.Provider>
  );
};
