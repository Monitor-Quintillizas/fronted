import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';
import styles from './ProtectedRoute.module.css';

/**
 * Componente de Protección de Rutas Privadas.
 * Verifica la existencia de una sesión válida antes de permitir el acceso al componente hijo.
 */
export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className={styles.loadingScreen}>
        <Loader2 className={styles.spinner} />
        <span className={styles.loadingText}>Verificando sesión...</span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
