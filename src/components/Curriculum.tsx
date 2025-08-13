import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Circle, 
  BookOpen, 
  Play, 
  Target,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Home
} from 'lucide-react';
import { TopicType } from '../data/curriculum.types';
import { useProgress } from '../contexts/ProgressContext';
import { useResources } from '../contexts/ResourcesContext';
import ResourceLoader from './ResourceLoader';

const Curriculum: React.FC = () => {
  const { state } = useProgress();
  const { getWeekResources, state: resourcesState } = useResources();
  const { curriculum } = state;
  const { isLoading: resourcesLoading } = resourcesState;
  const [expandedMonths, setExpandedMonths] = useState<Set<number>>(new Set([1])); // Primer mes expandido por defecto

  const toggleMonth = (monthId: number): void => {
    const newExpanded = new Set(expandedMonths);
    if (newExpanded.has(monthId)) {
      newExpanded.delete(monthId);
    } else {
      newExpanded.add(monthId);
    }
    setExpandedMonths(newExpanded);
  };

  const getMonthProgress = (month: typeof curriculum[0]): number => {
    const totalTopics = month.weeks.reduce((acc, week) => acc + week.topics.length, 0);
    const completedTopics = month.weeks.reduce((acc, week) => 
      acc + week.topics.filter(topic => topic.completed).length, 0
    );
    return Math.round((completedTopics / totalTopics) * 100);
  };

  const getWeekProgress = (week: typeof curriculum[0]['weeks'][0]): number => {
    const totalTopics = week.topics.length;
    const completedTopics = week.topics.filter(topic => topic.completed).length;
    return Math.round((completedTopics / totalTopics) * 100);
  };

  const getTopicIcon = (type: TopicType) => {
    const icons: Record<TopicType, any> = {
      teoria: BookOpen,
      practica: Play,
      comandos: Target,
      conceptos: BookOpen,
      herramientas: Target,
      programacion: BookOpen,
      osint: Target,
      explotacion: Target,
      'web-pentesting': Target,
      'post-exploitacion': Target,
      siem: Target,
      hardening: Target,
      'incident-response': Target,
      forense: Target,
      lab: Play,
      ctf: Target,
      especializacion: BookOpen,
      portafolio: BookOpen,
      certificacion: Target
    };
    return icons[type] || BookOpen; // Fallback a BookOpen si no encuentra el icono
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link href="/" className="btn btn-secondary flex items-center space-x-2">
              <Home className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
          </div>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Plan de Estudios Completo</h1>
            <p className="text-xl text-text-gray">
              Tu ruta de 6 meses hacia la ciberseguridad profesional
            </p>
          </div>
          
          <div className="w-24"></div> {/* Spacer para centrar el título */}
        </div>

        {/* Global Resource Loader */}
        {resourcesLoading && (
          <ResourceLoader 
            isLoading={resourcesLoading} 
            message="Cargando recursos del plan de estudios..." 
          />
        )}

        {/* Curriculum List */}
        <div className="space-y-4">
          {curriculum.map((month, monthIndex) => {
            const isExpanded = expandedMonths.has(month.id);
            const monthProgress = getMonthProgress(month);
            
            return (
              <motion.div
                key={month.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: monthIndex * 0.1 }}
                className="card"
              >
                {/* Month Header */}
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleMonth(month.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: month.color }}
                    />
                    <div>
                      <h2 className="text-xl font-bold text-white">{month.month}</h2>
                      <p className="text-text-gray">{month.title}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-text-gray">Progreso</p>
                      <p className="text-lg font-bold text-white">{monthProgress}%</p>
                    </div>
                    <div className="w-20 h-2 bg-dark-blue rounded-full overflow-hidden">
                      <div 
                        className="progress-fill"
                        style={{ width: `${monthProgress}%` }}
                      />
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-6 h-6 text-electric-blue" />
                    ) : (
                      <ChevronRight className="w-6 h-6 text-electric-blue" />
                    )}
                  </div>
                </div>

                {/* Month Objective */}
                <div className="mt-4 p-4 bg-dark-blue/30 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-electric-blue mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-white mb-1">Objetivo del mes</h3>
                      <p className="text-text-gray">{month.objective}</p>
                    </div>
                  </div>
                </div>

                {/* Weeks */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 space-y-4"
                  >
                    {month.weeks.map((week) => {
                      const weekProgress = getWeekProgress(week);
                      const weekCustomResources = getWeekResources(month.id, week.id);
                      
                      return (
                        <div key={week.id} className="border-l-2 border-electric-blue/30 pl-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-white">
                                {week.week} - {week.title}
                              </h3>
                              <p className="text-sm text-text-gray">{week.resource}</p>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="text-right">
                                <p className="text-xs text-text-gray">Progreso</p>
                                <p className="text-sm font-bold text-white">{weekProgress}%</p>
                              </div>
                              <div className="w-16 h-1.5 bg-dark-blue rounded-full overflow-hidden">
                                <div 
                                  className="progress-fill"
                                  style={{ width: `${weekProgress}%` }}
                                />
                              </div>
                              
                              {/* Custom Resources Indicator */}
                              {weekCustomResources.length > 0 && (
                                <div className="flex items-center space-x-1 text-electric-blue">
                                  <ExternalLink className="w-4 h-4" />
                                  <span className="text-xs font-medium">
                                    {weekCustomResources.length}
                                  </span>
                                </div>
                              )}
                              
                              <Link 
                                href={`/week/${month.id}/${week.id}`}
                                className="btn btn-primary text-sm px-3 py-1.5"
                              >
                                Ver detalles
                              </Link>
                            </div>
                          </div>

                          {/* Topics */}
                          <div className="space-y-3">
                            {week.topics.map((topic) => {
                              const TopicIcon = getTopicIcon(topic.type);
                              
                              return (
                                <div 
                                  key={topic.id}
                                  className="flex items-center space-x-3 p-3 bg-dark-blue/20 rounded-lg hover:bg-dark-blue/30 transition-colors"
                                >
                                  <div className="flex items-center space-x-2">
                                    {topic.completed ? (
                                      <CheckCircle className="w-5 h-5 text-success-green" />
                                    ) : (
                                      <Circle className="w-5 h-5 text-text-gray" />
                                    )}
                                    <TopicIcon className="w-4 h-4 text-electric-blue" />
                                  </div>
                                  
                                  <div className="flex-1">
                                    <p className={`text-sm ${topic.completed ? 'text-text-gray line-through' : 'text-white'}`}>
                                      {topic.title}
                                    </p>
                                    {topic.notes && (
                                      <p className="text-xs text-text-gray mt-1">{topic.notes}</p>
                                    )}
                                  </div>
                                  
                                  <div className="flex items-center space-x-2">
                                    <span className={`text-xs px-2 py-1 rounded-full ${
                                      topic.type === 'teoria' ? 'bg-blue-500/20 text-blue-300' :
                                      topic.type === 'practica' ? 'bg-green-500/20 text-green-300' :
                                      topic.type === 'comandos' ? 'bg-purple-500/20 text-purple-300' :
                                      'bg-gray-500/20 text-gray-300'
                                    }`}>
                                      {topic.type}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="card text-center"
        >
          <h3 className="text-xl font-bold text-white mb-4">Resumen del Plan</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-2xl font-bold text-electric-blue">6</p>
              <p className="text-sm text-text-gray">Meses</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-blue">20</p>
              <p className="text-sm text-text-gray">Semanas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-success-green">30</p>
              <p className="text-sm text-text-gray">Temas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-warning-orange">∞</p>
              <p className="text-sm text-text-gray">Posibilidades</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Curriculum;
