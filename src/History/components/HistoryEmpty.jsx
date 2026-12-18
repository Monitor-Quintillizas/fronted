import React from 'react';
import { Database } from 'lucide-react';
import styles from '../styles/History.module.css';

export default function HistoryEmpty({ serverMessage }) {
  return (
    <div className={styles.emptyBox}>
      <div className={styles.emptyIconWrap}>
        <Database className={styles.emptyIcon} />
      </div>
      <div>
        <h3 className={styles.emptyTitle}>Sin Registros en el Rango Consultado</h3>
        <p className={styles.emptyText}>
          {serverMessage || 'No existen registros en el rango de fechas consultado para este equipo.'}
        </p>
      </div>
    </div>
  );
}
