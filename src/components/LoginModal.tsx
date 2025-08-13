'use client'

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Lock, Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { signIn, signUp } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar errores cuando el usuario empiece a escribir
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    if (!formData.username.trim()) {
      newErrors.push('El nombre de usuario es requerido');
    }

    if (isSignUp) {
      if (!formData.email.trim()) {
        newErrors.push('El email es requerido');
      } else if (!formData.email.includes('@')) {
        newErrors.push('El email no es válido');
      }

      if (formData.password.length < 4) {
        newErrors.push('La contraseña debe tener al menos 4 caracteres');
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.push('Las contraseñas no coinciden');
      }
    } else {
      if (!formData.password.trim()) {
        newErrors.push('La contraseña es requerida');
      }
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors([]);
    setSuccessMessage('');

    try {
      let result;
      
      if (isSignUp) {
        result = await signUp(formData.username, formData.email, formData.password);
      } else {
        result = await signIn(formData.username, formData.password);
      }

      if (result.success) {
        setSuccessMessage(
          isSignUp 
            ? '¡Cuenta creada exitosamente! Bienvenido a LearnToHack.' 
            : '¡Inicio de sesión exitoso! Bienvenido de vuelta.'
        );
        
        // Limpiar formulario
        setFormData({
          username: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
        
        // Cerrar modal después de 2 segundos
        setTimeout(() => {
          onClose();
          setSuccessMessage('');
        }, 2000);
      } else {
        setErrors([result.error || 'Error desconocido']);
      }
    } catch (error) {
      console.error('Error en autenticación:', error);
      setErrors(['Error de conexión. Intenta de nuevo.']);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setErrors([]);
    setSuccessMessage('');
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
  };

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
            className="bg-dark-blue border border-accent-blue/20 rounded-xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}
                </h2>
                <p className="text-text-gray">
                  {isSignUp ? 'Únete a LearnToHack' : 'Accede a tu cuenta'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-text-gray hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Success Message */}
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-green-900/20 border border-green-500/30 text-green-400 rounded-lg flex items-center space-x-2"
              >
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm">{successMessage}</span>
              </motion.div>
            )}

            {/* Error Messages */}
            {errors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-400 rounded-lg"
              >
                {errors.map((error, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">{error}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-text-gray mb-2">
                  Nombre de Usuario
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-gray" />
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg pl-10 pr-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none"
                    placeholder="Tu nombre de usuario"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Email (solo para registro) */}
              {isSignUp && (
                <div>
                  <label className="block text-sm font-medium text-text-gray mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-gray" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg pl-10 pr-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none"
                      placeholder="tu@email.com"
                      disabled={isLoading}
                    />
                  </div>
                </div>
              )}

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-text-gray mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-gray" />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg pl-10 pr-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none"
                    placeholder={isSignUp ? "Mínimo 4 caracteres" : "Tu contraseña"}
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Confirm Password (solo para registro) */}
              {isSignUp && (
                <div>
                  <label className="block text-sm font-medium text-text-gray mb-2">
                    Confirmar Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-gray" />
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className="w-full bg-navy-blue/50 border border-accent-blue/30 rounded-lg pl-10 pr-3 py-2 text-white placeholder-text-gray focus:border-electric-blue focus:outline-none"
                      placeholder="Repite tu contraseña"
                      disabled={isLoading}
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span>
                  {isLoading 
                    ? (isSignUp ? 'Creando cuenta...' : 'Iniciando sesión...')
                    : (isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión')
                  }
                </span>
              </button>
            </form>

            {/* Toggle Mode */}
            <div className="mt-6 text-center">
              <button
                onClick={toggleMode}
                className="text-electric-blue hover:text-accent-blue transition-colors text-sm"
                disabled={isLoading}
              >
                {isSignUp 
                  ? '¿Ya tienes cuenta? Inicia sesión' 
                  : '¿No tienes cuenta? Regístrate'
                }
              </button>
            </div>

            {/* Benefits for Sign Up */}
            {isSignUp && (
              <div className="mt-6 p-4 bg-navy-blue/30 rounded-lg">
                <h3 className="text-sm font-semibold text-white mb-2">Beneficios de registrarte:</h3>
                <ul className="text-xs text-text-gray space-y-1">
                  <li>• Sincronización en la nube de tu progreso</li>
                  <li>• Recursos personalizados por semana</li>
                  <li>• Notas y comentarios persistentes</li>
                  <li>• Acceso desde cualquier dispositivo</li>
                </ul>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
