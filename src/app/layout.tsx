import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../index.css';
import ErrorBoundary from '../components/ErrorBoundary';
import { ProgressProvider } from '../contexts/ProgressContext';
import { AuthProvider } from '../contexts/AuthContext';
import { ResourcesProvider } from '../contexts/ResourcesContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LearnToHack - Tu Ruta de Ciberseguridad',
  description: 'Plan de estudios de 6 meses para convertirte en un profesional de la ciberseguridad',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <ErrorBoundary>
          <AuthProvider>
            <ProgressProvider>
              <ResourcesProvider>
                {children}
              </ResourcesProvider>
            </ProgressProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
