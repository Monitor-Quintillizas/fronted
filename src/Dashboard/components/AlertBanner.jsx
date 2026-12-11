import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import styles from '../styles/Dashboard.module.css';

export default function AlertBanner({
  alertTriggered,
  dismissAlert,
  activeAlerts,
  hostnameDisplay,
  onDismiss
}) {
  if (!alertTriggered || dismissAlert) return null;

  return (
    <div className={styles.alertBanner}>
      <div className={styles.alertContent}>
        <div className={styles.alertIconBox}>
          <AlertTriangle className={styles.iconMedium} />
        </div>
        <div>
          <h4 className={styles.alertTitle}>
            Umbral de Telemetría Excedido
            <span className={styles.alertBadge}>
              ALERTA
            </span>
          </h4>
          <p className={styles.alertMessage}>
            {activeAlerts && activeAlerts.length > 0
              ? activeAlerts.map((a) => a.message).join(' | ')
              : `El equipo ${hostnameDisplay} ha superado los límites establecidos.`}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className={styles.alertDismissButton}
        title="Cerrar aviso"
      >
        <X className={styles.iconMedium} />
      </button>
    </div>
  );
}
