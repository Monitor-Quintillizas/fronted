import React from 'react';
import styles from '../styles/History.module.css';

export default function HistoryKpis({ peakCpu, avgRam, totalSamples }) {
  return (
    <section className={styles.kpisGrid}>
      <div className={`${styles.kpiCard} ${styles.kpiCardCpu}`}>
        <span className={styles.kpiLabel}>Pico Máximo de CPU</span>
        <div className={styles.kpiValue}>{peakCpu}%</div>
      </div>

      <div className={`${styles.kpiCard} ${styles.kpiCardRam}`}>
        <span className={styles.kpiLabel}>Promedio de RAM</span>
        <div className={styles.kpiValue}>{avgRam}%</div>
      </div>

      <div className={`${styles.kpiCard} ${styles.kpiCardSamples}`}>
        <span className={styles.kpiLabel}>Total de Muestras</span>
        <div className={styles.kpiValue}>{totalSamples}</div>
      </div>
    </section>
  );
}
