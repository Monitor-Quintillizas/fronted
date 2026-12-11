import React from 'react';
import { Server, Monitor, LayoutGrid, RefreshCw } from 'lucide-react';
import styles from '../styles/Dashboard.module.css';

export default function DashboardHeader({
  hostnameDisplay,
  selectedHost,
  osDisplay,
  uptimeFormatted,
  viewMode,
  onViewModeChange,
  onRefetch,
  loading,
  isOnline,
  hasMetrics
}) {
  const statusLabel = isOnline
    ? 'En línea'
    : !hasMetrics
      ? 'Sin lecturas'
      : 'Desconectado';

  const statusPillVariant = isOnline
    ? styles.statusPillOnline
    : !hasMetrics
      ? styles.statusPillWarning
      : styles.statusPillOffline;

  const statusDotVariant = isOnline
    ? styles.statusDotOnline
    : !hasMetrics
      ? styles.statusDotWarning
      : styles.statusDotOffline;

  return (
    <div className={styles.headerBar}>
      <div className={styles.headerHostGroup}>
        <div className={styles.headerServerBox}>
          <Server className={styles.iconMedium} />
        </div>
        <div>
          <div className={styles.headerTitleRow}>
            <h1 className={styles.headerHostname}>{hostnameDisplay}</h1>
            <span className={`${styles.statusPill} ${statusPillVariant}`}>
              <span className={`${styles.statusDot} ${statusDotVariant}`} />
              {statusLabel}
            </span>
          </div>
          <p className={styles.headerMeta}>
            IP: <span className={styles.metaValue}>{selectedHost.ip_address}</span> • SO: <span className={styles.metaValue}>{osDisplay}</span> • Uptime: <span className={styles.metaUptime}>{uptimeFormatted}</span>
          </p>
        </div>
      </div>

      <div className={styles.headerControls}>
        <div className={styles.viewSwitcher}>
          <button
            type="button"
            onClick={() => onViewModeChange('taskmgr')}
            className={`${styles.viewButton} ${viewMode === 'taskmgr' ? styles.viewButtonActive : ''}`}
          >
            <Monitor className={styles.iconSmall} />
            <span>Rendimiento</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('cards')}
            className={`${styles.viewButton} ${viewMode === 'cards' ? styles.viewButtonActive : ''}`}
          >
            <LayoutGrid className={styles.iconSmall} />
            <span>Tarjetas</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onRefetch}
          className={styles.refreshButton}
          title="Refrescar muestra"
        >
          <RefreshCw className={`${styles.iconSmall} ${loading ? styles.refreshSpin : ''}`} />
        </button>
      </div>
    </div>
  );
}
