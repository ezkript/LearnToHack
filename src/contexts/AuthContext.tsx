'use client'

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '../lib/api-client';

interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (username: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar usuario desde la sesión al inicializar
  useEffect(() => {
    loadUserFromSession();
  }, []);

  const loadUserFromSession = () => {
    try {
      if (typeof window !== 'undefined') {
        const savedUser = localStorage.getItem('learnToHackSession');
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
        }
      }
    } catch (error) {
      console.error('Error loading user from session:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (username: string, password: string) => {
    try {
      const response = await apiClient.signIn(username, password);
      
      if (response.success && response.data?.user) {
        const userData = response.data.user;
        setUser(userData);
        
        // Guardar en localStorage para persistencia
        if (typeof window !== 'undefined') {
          localStorage.setItem('learnToHackSession', JSON.stringify(userData));
        }
        
        return { success: true };
      } else {
        return { 
          success: false, 
          error: response.error || 'Error al iniciar sesión' 
        };
      }
    } catch (error) {
      console.error('Error signing in:', error);
      return { 
        success: false, 
        error: 'Error de conexión' 
      };
    }
  };

  const signUp = async (username: string, email: string, password: string) => {
    try {
      const response = await apiClient.signUp(username, email, password);
      
      if (response.success && response.data?.user) {
        const userData = response.data.user;
        setUser(userData);
        
        // Guardar en localStorage para persistencia
        if (typeof window !== 'undefined') {
          localStorage.setItem('learnToHackSession', JSON.stringify(userData));
        }
        
        return { success: true };
      } else {
        return { 
          success: false, 
          error: response.error || 'Error al registrar usuario' 
        };
      }
    } catch (error) {
      console.error('Error signing up:', error);
      return { 
        success: false, 
        error: 'Error de conexión' 
      };
    }
  };

  const signOut = async () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('learnToHackSession');
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    signIn,
    signUp,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
