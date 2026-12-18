import React from 'react';
import styles from '../styles/History.module.css';

export default function HistoryTable({ historyData }) {
  return (
    <section className={styles.tableCard}>
      <div className={styles.tableHeader}>
        <h3 className={styles.tableTitle}>Tabla de Registros de Telemetría</h3>
        <span className={styles.tableCount}>
          {historyData.length} Muestras
        </span>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead className={styles.tableHead}>
            <tr>
              <th className={styles.tableHeadCellFirst}>ID Métrica</th>
              <th className={styles.tableHeadCell}>Fecha y Hora Medición</th>
              <th className={styles.tableHeadCell}>Uso CPU</th>
              <th className={styles.tableHeadCell}>RAM Utilizada</th>
              <th className={styles.tableHeadCell}>Uso RAM</th>
              <th className={styles.tableHeadCellLast}>Uso Disco</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((row, idx) => (
              <tr key={row.metric_id || idx} className={styles.tableRow}>
                <td className={styles.cellId}>{row.metric_id || idx + 1}</td>
                <td className={styles.cellDate}>{row.measured_at}</td>
                <td className={styles.cellCpu}>{row.cpu_usage_pct}%</td>
                <td className={styles.cellRamUsed}>{row.ram_used_mb} MB</td>
                <td className={styles.cellRamPct}>{row.ram_usage_pct}%</td>
                <td className={styles.cellDiskPct}>{row.disk_usage_pct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
