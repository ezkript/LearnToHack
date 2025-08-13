'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Target, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Award,
  User,
  LogOut,
  Loader2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProgress } from '../contexts/ProgressContext';
import LoginModal from './LoginModal';

const Dashboard: React.FC = () => {
  const { user, isAuthenticated, signOut, isLoading: authLoading } = useAuth();
  const { state, initializeApp } = useProgress();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Inicializar la app cuando el usuario esté autenticado
  useEffect(() => {
    if (isAuthenticated && user && !state.isLoading) {
      initializeApp();
    }
  }, [isAuthenticated, user]); // Remover initializeApp y state.isLoading de las dependencias

  const handleSignOut = async () => {
    await signOut();
  };

  // Calcular estadísticas
  const totalTopics = state.curriculum.reduce((acc, month) => 
    acc + month.weeks.reduce((weekAcc, week) => 
      weekAcc + week.topics.length, 0
    ), 0
  );

  const completedTopics = state.curriculum.reduce((acc, month) => 
    acc + month.weeks.reduce((weekAcc, week) => 
      weekAcc + week.topics.filter(topic => topic.completed).length, 0
    ), 0
  );

  const totalWeeks = state.curriculum.reduce((acc, month) => 
    acc + month.weeks.length, 0
  );

  const completedWeeks = state.curriculum.reduce((acc, month) => 
    acc + month.weeks.filter(week => week.completed).length, 0
  );

  const overallProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  // Obtener semana actual
  const currentWeek = state.curriculum.reduce((current, month) => {
    const weekInMonth = month.weeks.find(week => !week.completed);
    if (weekInMonth && !current) {
      return {
        month: month.month,
        week: weekInMonth.week,
        title: weekInMonth.title,
        color: month.color
      };
    }
    return current;
  }, null as { month: string; week: string; title: string; color: string } | null);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-dark-blue flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-electric-blue animate-spin mx-auto mb-4" />
          <p className="text-text-gray">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-blue">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                LearnToHack
              </h1>
              <p className="text-xl text-text-gray">
                Tu ruta de aprendizaje en ciberseguridad
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center space-x-2 text-white">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{user?.username}</span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="btn btn-secondary flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Cerrar Sesión</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="btn btn-primary flex items-center space-x-2"
                >
                  <User className="w-4 h-4" />
                  <span>Iniciar Sesión</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-electric-blue/20 rounded-lg">
                  <BookOpen className="w-6 h-6 text-electric-blue" />
                </div>
                <div>
                  <p className="text-text-gray text-sm">Progreso General</p>
                  <p className="text-2xl font-bold text-white">{overallProgress}%</p>
                </div>
              </div>
              <div className="mt-4 w-full bg-dark-blue rounded-full h-2">
                <div 
                  className="progress-fill h-2 rounded-full"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <Target className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-text-gray text-sm">Temas Completados</p>
                  <p className="text-2xl font-bold text-white">
                    {completedTopics}/{totalTopics}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Calendar className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-text-gray text-sm">Semanas Completadas</p>
                  <p className="text-2xl font-bold text-white">
                    {completedWeeks}/{totalWeeks}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-yellow-500/20 rounded-lg">
                  <Award className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <p className="text-text-gray text-sm">Nivel Estimado</p>
                  <p className="text-2xl font-bold text-white">
                    {overallProgress >= 80 ? 'Avanzado' : 
                     overallProgress >= 50 ? 'Intermedio' : 
                     overallProgress >= 20 ? 'Principiante' : 'Novato'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Current Week */}
          {currentWeek && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Semana Actual</h2>
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: currentWeek.color }}
                />
              </div>
              
              <div className="bg-dark-blue/30 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Clock className="w-5 h-5 text-electric-blue" />
                  <h3 className="text-lg font-semibold text-white">
                    {currentWeek.month} - {currentWeek.week}
                  </h3>
                </div>
                <p className="text-text-gray mb-4">{currentWeek.title}</p>
                <Link 
                  href={`/week/${state.curriculum.findIndex(m => m.month === currentWeek.month) + 1}/${state.curriculum.find(m => m.month === currentWeek.month)?.weeks.findIndex(w => w.week === currentWeek.week)! + 1}`}
                  className="btn btn-primary inline-flex items-center space-x-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Continuar</span>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <Link href="/curriculum" className="card hover:border-electric-blue transition-colors cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Ver Plan de Estudios</h3>
                  <p className="text-text-gray">Explora todo el contenido del curso</p>
                </div>
              </div>
            </Link>

            <div className="card">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <Target className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Próximas Funciones</h3>
                  <p className="text-text-gray">Gráficos, badges y más herramientas</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Error Display */}
          {state.error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-900/20 border border-red-500/30 rounded-lg p-4"
            >
              <p className="text-red-400 text-sm">{state.error}</p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
