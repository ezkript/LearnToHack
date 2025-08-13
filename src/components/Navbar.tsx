import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Shield, BookOpen, BarChart3, Target } from 'lucide-react';
import { getProgressStats } from '../data/curriculum';
import { NavbarProps, NavItem } from './Navbar.types';

const Navbar: React.FC<NavbarProps> = ({ curriculum }) => {
  const pathname = usePathname();
  const stats = curriculum ? getProgressStats() : { overallProgress: 0 };

  const navItems: NavItem[] = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/curriculum', label: 'Plan de Estudios', icon: BookOpen },
  ];

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-accent-blue/20"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-electric-blue group-hover:text-accent-blue transition-colors" />
              <Target className="w-4 h-4 text-white absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">LearnToHack</h1>
              <p className="text-xs text-text-gray">Tu ruta de ciberseguridad</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-electric-blue text-white shadow-lg'
                      : 'text-text-gray hover:text-white hover:bg-accent-blue/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm text-text-gray">Progreso General</p>
              <p className="text-lg font-bold text-white">{stats.overallProgress}%</p>
            </div>
            <div className="w-16 h-2 bg-dark-blue rounded-full overflow-hidden">
              <div 
                className="progress-fill"
                style={{ width: `${stats.overallProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
