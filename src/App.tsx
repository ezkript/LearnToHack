import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import { useProgress } from './contexts/ProgressContext';

const App: React.FC = () => {
  const { state } = useProgress();

  // Mostrar loading mientras se cargan los datos
  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-navy-blue flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-blue mx-auto mb-4"></div>
          <p className="text-text-gray">Cargando tu progreso...</p>
        </div>
      </div>
    );
  }

  // Mostrar error si hay alguno
  if (state.error) {
    return (
      <div className="min-h-screen bg-navy-blue flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="card text-center">
            <h1 className="text-xl font-bold text-white mb-4">Error</h1>
            <p className="text-text-gray mb-4">{state.error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Recargar página
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="App"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar curriculum={state.curriculum} />
      <main className="min-h-screen pt-20">
        <Dashboard />
      </main>
    </motion.div>
  );
};

export default App;
