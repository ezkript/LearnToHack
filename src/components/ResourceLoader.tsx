import React from 'react';
import { motion } from 'framer-motion';
import { Loader2, ExternalLink } from 'lucide-react';

interface ResourceLoaderProps {
  isLoading: boolean;
  message?: string;
}

const ResourceLoader: React.FC<ResourceLoaderProps> = ({ 
  isLoading, 
  message = 'Cargando recursos...' 
}) => {
  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center justify-center space-x-3 p-4 bg-navy-blue/50 border border-accent-blue/20 rounded-lg"
    >
      <Loader2 className="w-5 h-5 text-electric-blue animate-spin" />
      <div className="flex items-center space-x-2">
        <ExternalLink className="w-4 h-4 text-electric-blue" />
        <span className="text-sm text-white font-medium">{message}</span>
      </div>
    </motion.div>
  );
};

export default ResourceLoader;
