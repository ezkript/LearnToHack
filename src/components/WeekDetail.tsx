import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  CheckCircle, 
  Circle, 
  BookOpen, 
  Play, 
  Target, 
  Edit3,
  Save,
  X,
  ExternalLink,
  Calendar,
  Clock,
  Home,
  AlertCircle
} from 'lucide-react';
import { WeekDetailState } from './WeekDetail.types';
import { TopicType } from '../data/curriculum.types';
import { useProgress } from '../contexts/ProgressContext';
import { useResources } from '../contexts/ResourcesContext';
import ResourceModal from './ResourceModal';
import ResourceLoader from './ResourceLoader';

const WeekDetail: React.FC<{ monthId?: string; weekId?: string }> = ({ monthId, weekId }) => {
  const { state, updateTopic, updateWeek } = useProgress();
  const { state: resourcesState, getWeekResources, setCustomResources, loadWeekResources } = useResources();
  const { curriculum, error: progressError } = state;
  const { isLoading: resourcesLoading } = resourcesState;
  const { clearError } = useProgress();
  const [editingNotes, setEditingNotes] = useState<WeekDetailState['editingNotes']>(null);
  const [noteText, setNoteText] = useState<WeekDetailState['noteText']>('');
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);

  const month = curriculum.find(m => m.id === parseInt(monthId || '0'));
  const week = month?.weeks.find(w => w.id === parseInt(weekId || '0'));

  // Cargar recursos específicos de esta semana
  useEffect(() => {
    if (month && week) {
      loadWeekResources(month.id, week.id);
    }
  }, [month?.id, week?.id, loadWeekResources]);

  if (!month || !week) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Semana no encontrada</h1>
          <Link href="/curriculum" className="btn btn-primary">
            Volver al plan de estudios
          </Link>
        </div>
      </div>
    );
  }

  const weekProgress = Math.round(
    (week.topics.filter(topic => topic.completed).length / week.topics.length) * 100
  );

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

  const handleTopicToggle = (topicId: number, completed: boolean): void => {
    updateTopic(month.id, week.id, topicId, completed);
  };

  const handleWeekToggle = (completed: boolean): void => {
    updateWeek(month.id, week.id, completed);
  };

  const startEditingNotes = (topic: typeof week.topics[0]): void => {
    setEditingNotes(topic.id);
    setNoteText(topic.notes || '');
  };

  const saveNotes = (topicId: number): void => {
    const topic = week.topics.find(t => t.id === topicId);
    if (topic) {
      updateTopic(month.id, week.id, topicId, topic.completed, noteText);
    }
    setEditingNotes(null);
    setNoteText('');
  };

  const cancelEditing = (): void => {
    setEditingNotes(null);
    setNoteText('');
  };

  // Obtener recursos personalizados para esta semana
  const weekCustomResources = getWeekResources(month.id, week.id);
  
  const handleSaveResources = async (resources: any[]) => {
    if (month && week) {
      try {
        await setCustomResources(month.id, week.id, resources);
      } catch (error) {
        // El error ya se maneja en el ResourcesContext, no necesitamos hacer nada más aquí
      }
    }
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
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/curriculum" className="btn btn-secondary flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Curriculum</span>
            </Link>
            
            <Link href="/" className="btn btn-secondary flex items-center space-x-2">
              <Home className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
          </div>
          
          <div className="text-right">
            <h1 className="text-3xl font-bold text-white">{week.week}</h1>
            <p className="text-xl text-text-gray">{week.title}</p>
          </div>
        </div>

        {/* Error Display */}
        {progressError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 flex items-center space-x-3"
          >
            <AlertCircle className="w-5 h-5 text-red-400" />
            <div>
              <p className="text-red-400 font-medium">Error al guardar progreso</p>
              <p className="text-red-300 text-sm">{progressError}</p>
            </div>
            <button
              onClick={clearError}
              className="ml-auto btn btn-secondary text-sm px-3 py-1.5 flex items-center space-x-2"
            >
              <X className="w-4 h-4" />
              <span>Limpiar Error</span>
            </button>
          </motion.div>
        )}

        {/* Week Info Card */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div 
                className="w-6 h-6 rounded-full"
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
                <p className="text-2xl font-bold text-white">{weekProgress}%</p>
              </div>
              <div className="w-24 h-3 bg-dark-blue rounded-full overflow-hidden">
                <div 
                  className="progress-fill"
                  style={{ width: `${weekProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Resource */}
          <div className="bg-dark-blue/30 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-electric-blue" />
                <div>
                  <h3 className="font-semibold text-white">Recurso Principal</h3>
                  <p className="text-text-gray">{week.resource}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsResourceModalOpen(true)}
                className="btn btn-secondary text-sm px-3 py-1.5 flex items-center space-x-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Gestionar Recursos</span>
              </button>
            </div>
          </div>

          {/* Custom Resources */}
          <div className="bg-dark-blue/30 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <ExternalLink className="w-5 h-5 text-electric-blue" />
                <h3 className="font-semibold text-white">Recursos</h3>
                {weekCustomResources.length > 0 && (
                  <span className="bg-electric-blue/20 text-electric-blue text-xs px-2 py-1 rounded-full">
                    {weekCustomResources.length}
                  </span>
                )}
              </div>
              <button 
                onClick={() => setIsResourceModalOpen(true)}
                className="text-sm text-electric-blue hover:text-accent-blue transition-colors"
              >
                {weekCustomResources.length > 0 ? 'Editar' : 'Agregar'}
              </button>
            </div>
            
            {resourcesLoading ? (
              <ResourceLoader isLoading={resourcesLoading} />
            ) : (
              weekCustomResources.length > 0 ? (
                <div className="space-y-3">
                  {weekCustomResources.map((resource) => (
                    <div
                      key={resource.id}
                      className="bg-navy-blue/50 border border-accent-blue/20 rounded-lg p-3 hover:border-electric-blue transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-white">{resource.title}</h4>
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-electric-blue hover:text-accent-blue transition-colors"
                              title="Abrir enlace"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                          <p className="text-xs text-text-gray mb-1">{resource.url}</p>
                          {resource.description && (
                            <p className="text-sm text-text-gray">{resource.description}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <ExternalLink className="w-8 h-8 text-text-gray mx-auto mb-3" />
                  <p className="text-text-gray mb-2">No hay recursos adicionales</p>
                  <p className="text-sm text-text-gray mb-4">
                    Agrega enlaces útiles como cursos, tutoriales o documentación
                  </p>
                  <button 
                    onClick={() => setIsResourceModalOpen(true)}
                    className="btn btn-primary text-sm px-4 py-2"
                  >
                    Agregar Primer Recurso
                  </button>
                </div>
              )
            )}
          </div>

          {/* Week Completion Toggle */}
          <div className="flex items-center justify-between p-4 bg-dark-blue/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleWeekToggle(!week.completed)}
                className="flex items-center space-x-2"
              >
                {week.completed ? (
                  <CheckCircle className="w-6 h-6 text-success-green" />
                ) : (
                  <Circle className="w-6 h-6 text-text-gray" />
                )}
                <span className="text-white font-medium">
                  Marcar semana como completada
                </span>
              </button>
            </div>
            {week.completed && (
              <span className="text-success-green text-sm font-medium">
                ¡Completada!
              </span>
            )}
          </div>
        </div>

        {/* Topics */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Temas de la semana</h2>
          
          {week.topics.map((topic, index) => {
            const TopicIcon = getTopicIcon(topic.type);
            
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-start space-x-4">
                  {/* Topic Icon and Toggle */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleTopicToggle(topic.id, !topic.completed)}
                      className="flex items-center space-x-2"
                    >
                      {topic.completed ? (
                        <CheckCircle className="w-6 h-6 text-success-green" />
                      ) : (
                        <Circle className="w-6 h-6 text-text-gray hover:text-electric-blue transition-colors" />
                      )}
                    </button>
                    <TopicIcon className="w-5 h-5 text-electric-blue" />
                  </div>

                  {/* Topic Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-lg font-semibold ${
                        topic.completed ? 'text-text-gray line-through' : 'text-white'
                      }`}>
                        {topic.title}
                      </h3>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          topic.type === 'teoria' ? 'bg-blue-500/20 text-blue-300' :
                          topic.type === 'practica' ? 'bg-green-500/20 text-green-300' :
                          topic.type === 'comandos' ? 'bg-purple-500/20 text-purple-300' :
                          'bg-gray-500/20 text-gray-300'
                        }`}>
                          {topic.type}
                        </span>
                        
                        <button
                          onClick={() => startEditingNotes(topic)}
                          className="p-1 text-text-gray hover:text-electric-blue transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Notes Section */}
                    {editingNotes === topic.id ? (
                      <div className="space-y-2">
                        <textarea
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          placeholder="Agrega tus notas aquí..."
                          className="w-full p-3 bg-dark-blue/50 border border-accent-blue/30 rounded-lg text-white placeholder-text-gray resize-none"
                          rows={3}
                        />
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => saveNotes(topic.id)}
                            className="btn btn-primary text-sm px-3 py-1.5 flex items-center space-x-2"
                          >
                            <Save className="w-4 h-4" />
                            <span>Guardar</span>
                          </button>
                          <button
                            onClick={cancelEditing}
                            className="btn btn-secondary text-sm px-3 py-1.5 flex items-center space-x-2"
                          >
                            <X className="w-4 h-4" />
                            <span>Cancelar</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      topic.notes && (
                        <div className="bg-dark-blue/30 rounded-lg p-3">
                          <p className="text-sm text-text-gray">{topic.notes}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Calendar className="w-5 h-5 text-electric-blue" />
            <span className="text-text-gray">
              {week.topics.filter(t => t.completed).length} de {week.topics.length} temas completados
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-text-gray" />
            <span className="text-sm text-text-gray">Tiempo estimado: 1 semana</span>
          </div>
        </div>
      </motion.div>

      {/* Resource Modal */}
      <ResourceModal
        isOpen={isResourceModalOpen}
        onClose={() => setIsResourceModalOpen(false)}
        weekResource={week?.resource || ''}
        onSaveResources={handleSaveResources}
        currentResources={weekCustomResources}
      />
    </div>
  );
};

export default WeekDetail;
