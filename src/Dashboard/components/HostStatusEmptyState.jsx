import React from 'react';
import { WifiOff, DatabaseZap, RefreshCw, AlertCircle } from 'lucide-react';
import { formatLastSeen } from '../../Navbar/utils/hostStatus';
import styles from '../styles/Dashboard.module.css';

export default function HostStatusEmptyState({
  selectedHost,
  hasNoReadings,
  isOnline,
  error,
  loading,
  onRefetch
}) {
  if (loading) {
    return (
      <div className={styles.emptyLoadingCard}>
        <RefreshCw className={styles.emptyLoadingSpinner} />
        <h2 className={styles.emptyLoadingTitle}>Consultando telemetría del equipo...</h2>
        <p className={styles.emptyLoadingHost}>
          {selectedHost?.hostname || 'Equipo seleccionado'}
        </p>
      </div>
    );
  }

  let Icon = WifiOff;
  let badgeText = 'Desconectado';
  let badgeVariant = styles.emptyBadgeError;
  let iconVariant = styles.emptyIconError;
  let title = 'Equipo desconectado';
  let description = `El equipo ${selectedHost?.hostname || ''} no ha enviado lecturas en los últimos 30 segundos (${formatLastSeen(selectedHost)}). Inicia o reinicia el agente en ese equipo para reanudar el monitoreo en vivo.`;

  if (error) {
    Icon = AlertCircle;
    badgeText = 'Error de conexión';
    badgeVariant = styles.emptyBadgeWarning;
    iconVariant = styles.emptyIconWarning;
    title = 'No se pudo consultar el backend';
    description = error;
  } else if (hasNoReadings || isOnline === false) {
    if (hasNoReadings) {
      Icon = DatabaseZap;
      badgeText = 'Sin lecturas';
      badgeVariant = styles.emptyBadgeWarning;
      iconVariant = styles.emptyIconWarning;
      title = 'Este equipo aún no tiene lecturas registradas';
      description = `El equipo ${selectedHost?.hostname || ''} todavía no ha enviado métricas al backend. Ejecuta el agente python/monitor.py en esa computadora para comenzar a recibir datos.`;
    }
  }

  return (
    <div className={styles.emptyStateCard}>
      <div className={`${styles.emptyIconBox} ${iconVariant}`}>
        <Icon className={styles.iconLarge} />
      </div>

      <div className={styles.emptyTextGroup}>
        <span className={`${styles.emptyBadge} ${badgeVariant}`}>
          {badgeText}
        </span>
        <h2 className={styles.emptyTitle}>{title}</h2>
        <p className={styles.emptyDescription}>{description}</p>
      </div>

      <div className={styles.emptyActions}>
        <button
          type="button"
          onClick={onRefetch}
          className={styles.retryButton}
        >
          <RefreshCw className={styles.iconSmall} />
          <span>Comprobar nuevamente</span>
        </button>
      </div>
    </div>
  );
}
