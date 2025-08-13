'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      // Si hay un fallback personalizado, usarlo
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Fallback por defecto
      return (
        <div className="min-h-screen bg-navy-blue flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="card text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-danger-red/20 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-danger-red" />
                </div>
              </div>
              
              <h1 className="text-2xl font-bold text-white mb-4">
                ¡Ups! Algo salió mal
              </h1>
              
              <p className="text-text-gray mb-6">
                Ha ocurrido un error inesperado. No te preocupes, tu progreso está seguro.
              </p>

              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mb-6 text-left">
                  <summary className="cursor-pointer text-electric-blue hover:text-accent-blue mb-2">
                    Ver detalles del error (solo desarrollo)
                  </summary>
                  <div className="bg-dark-blue/50 rounded-lg p-4 text-sm">
                    <p className="text-danger-red mb-2">
                      <strong>Error:</strong> {this.state.error.toString()}
                    </p>
                    {this.state.errorInfo && (
                      <pre className="text-text-gray text-xs overflow-auto">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    )}
                  </div>
                </details>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={this.handleReset}
                  className="btn btn-primary flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Reintentar</span>
                </button>
                
                <Link href="/" className="btn btn-secondary flex items-center justify-center space-x-2">
                  <Home className="w-4 h-4" />
                  <span>Ir al inicio</span>
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-accent-blue/20">
                <p className="text-xs text-text-gray">
                  Si el problema persiste, intenta recargar la página o contacta al soporte.
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
