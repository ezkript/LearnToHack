'use client'

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Plus, Edit3, Trash2, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import ResourceLoader from './ResourceLoader';

interface Resource {
  id: string;
  title: string;
  url: string;
  description?: string;
}

interface ResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  weekResource: string;
  onSaveResources: (resources: Resource[]) => Promise<void>;
  currentResources: Resource[];
}

const ResourceModal: React.FC<ResourceModalProps> = ({
  isOpen,
  onClose,
  weekResource,
  onSaveResources,
  currentResources
}) => {
  const [resources, setResources] = useState<Resource[]>(currentResources);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [newResource, setNewResource] = useState({
    title: '',
    url: '',
    description: ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  // Actualizar recursos cuando cambien los currentResources
  React.useEffect(() => {
    setResources(currentResources);
  }, [currentResources]);

  const handleAddResource = async () => {
    if (newResource.title && newResource.url) {
      const resource: Resource = {
        id: Date.now().toString(),
        title: newResource.title,
        url: newResource.url,
        description: newResource.description || ''
      };
      
      const updatedResources = [...resources, resource];
      setResources(updatedResources);
      
      try {
        setIsSaving(true);
        setSaveStatus({ type: null, message: '' });
        await onSaveResources(updatedResources);
        setSaveStatus({ type: 'success', message: 'Recurso guardado exitosamente' });
        setNewResource({ title: '', url: '', description: '' });
        
        // Limpiar mensaje de éxito después de 2 segundos
        setTimeout(() => {
          setSaveStatus({ type: null, message: '' });
        }, 2000);
      } catch (error) {
        setSaveStatus({ 
          type: 'error', 
          message: error instanceof Error ? error.message : 'Error al guardar el recurso' 
        });
        // Revertir cambios en caso de error
        setResources(resources);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleEditResource = (resource: Resource) => {
    setEditingResource(resource);
    setNewResource({
      title: resource.title,
      url: resource.url,
      description: resource.description || ''
    });
  };

  const handleUpdateResource = async () => {
    if (editingResource && newResource.title && newResource.url) {
      const updatedResources = resources.map(r => 
        r.id === editingResource.id 
          ? { ...r, ...newResource }
          : r
      );
      
      const originalResources = [...resources];
      setResources(updatedResources);
      
      try {
        setIsSaving(true);
        setSaveStatus({ type: null, message: '' });
        await onSaveResources(updatedResources);
        setSaveStatus({ type: 'success', message: 'Recurso actualizado exitosamente' });
        setEditingResource(null);
        setNewResource({ title: '', url: '', description: '' });
        
        // Limpiar mensaje de éxito después de 2 segundos
        setTimeout(() => {
          setSaveStatus({ type: null, message: '' });
        }, 2000);
      } catch (error) {
        setSaveStatus({ 
          type: 'error', 
          message: error instanceof Error ? error.message : 'Error al actualizar el recurso' 
        });
        // Revertir cambios en caso de error
        setResources(originalResources);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleDeleteResource = async (resourceId: string) => {
    const updatedResources = resources.filter(r => r.id !== resourceId);
    const originalResources = [...resources];
    setResources(updatedResources);
    
    try {
      setIsSaving(true);
      setSaveStatus({ type: null, message: '' });
      await onSaveResources(updatedResources);
      setSaveStatus({ type: 'success', message: 'Recurso eliminado exitosamente' });
      
      // Limpiar mensaje de éxito después de 2 segundos
      setTimeout(() => {
        setSaveStatus({ type: null, message: '' });
      }, 2000);
    } catch (error) {
      setSaveStatus({ 
        type: 'error', 
        message: error instanceof Error ? error.message : 'Error al eliminar el recurso' 
      });
      // Revertir cambios en caso de error
      setResources(originalResources);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingResource(null);
    setNewResource({ title: '', url: '', description: '' });
  };

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const isFormValid = newResource.title.trim() && 
                     newResource.url.trim() && 
                     validateUrl(newResource.url);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-dark-blue border border-accent-blue/20 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">Recursos de Estudio</h2>
                <p className="text-text-gray">Agrega enlaces útiles para esta semana</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-text-gray hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Status Messages */}
            {saveStatus.type && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-4 p-3 rounded-lg flex items-center space-x-2 ${
                  saveStatus.type === 'success' 
                    ? 'bg-green-900/20 border border-green-500/30 text-green-400'
                    : 'bg-red-900/20 border border-red-500/30 text-red-400'
                }`}
              >
                {saveStatus.type === 'success' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                <span className="text-sm">{saveStatus.message}</span>
              </motion.div>
            )}

            {/* Current Week Resource */}
            <div className="bg-navy-blue/50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-white mb-2">Recurso Principal</h3>
              <p className="text-text-gray">{weekResource}</p>
            </div>

            {/* Add/Edit Form */}
            <div className="space-y-4 mb-6">
              <h3 className="text-lg font-semibold text-white">
                {editingResource ? 'Editar Recurso' : 'Agregar Nuevo Recurso'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-gray mb-2">
                    Título *
                  </label>
                  <input
                    type="text"
                    value={newResource.title}
                    onChange={(e) => setNewResource(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Ej: Curso de Wireshark"
                    className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg px-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none"
                    disabled={isSaving}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-gray mb-2">
                    URL *
                  </label>
                  <input
                    type="url"
                    value={newResource.url}
                    onChange={(e) => setNewResource(prev => ({ ...prev, url: e.target.value }))}
                    placeholder="https://ejemplo.com/curso"
                    className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg px-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none"
                    disabled={isSaving}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-gray mb-2">
                  Descripción (opcional)
                </label>
                <textarea
                  value={newResource.description}
                  onChange={(e) => setNewResource(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Breve descripción del recurso..."
                  rows={3}
                  className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg px-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none resize-none"
                  disabled={isSaving}
                />
              </div>
              
              <div className="flex items-center space-x-3">
                {editingResource ? (
                  <>
                    <button
                      onClick={handleUpdateResource}
                      disabled={!isFormValid || isSaving}
                      className="btn btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Edit3 className="w-4 h-4" />
                      )}
                      <span>{isSaving ? 'Guardando...' : 'Actualizar'}</span>
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="btn btn-secondary"
                      disabled={isSaving}
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleAddResource}
                    disabled={!isFormValid || isSaving}
                    className="btn btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>{isSaving ? 'Guardando...' : 'Agregar Recurso'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Resources List */}
            {resources.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Recursos Guardados</h3>
                
                {isSaving && (
                  <ResourceLoader 
                    isLoading={isSaving} 
                    message="Guardando cambios..." 
                  />
                )}
                
                {resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="bg-navy-blue/50 border border-accent-blue/20 rounded-lg p-4 hover:border-electric-blue transition-colors"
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
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => handleEditResource(resource)}
                          className="p-1 text-text-gray hover:text-electric-blue transition-colors"
                          disabled={isSaving}
                          title="Editar"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteResource(resource.id)}
                          className="p-1 text-text-gray hover:text-red-400 transition-colors"
                          disabled={isSaving}
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Close Button */}
            <div className="flex justify-end mt-6">
              <button
                onClick={onClose}
                className="btn btn-secondary"
                disabled={isSaving}
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResourceModal;
