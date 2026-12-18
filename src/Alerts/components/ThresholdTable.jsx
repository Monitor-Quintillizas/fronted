import React from 'react';
import {
  Edit2,
  Trash2,
  Cpu,
  MemoryStick,
  HardDrive,
  Loader2
} from 'lucide-react';
import styles from '../styles/Alerts.module.css';

export default function ThresholdTable({
  thresholds,
  loading,
  selectedHost,
  onOpenCreate,
  onOpenEdit,
  onDeleteClick
}) {
  return (
    <section className={styles.tableSection}>
      <div className={styles.tableHeader}>
        <div>
          <h3 className={styles.tableTitle}>
            Umbrales Activos para <span className={styles.tableHostname}>{selectedHost.hostname}</span>
          </h3>
          <p className={styles.tableSubtitle}>Consultados desde la tabla THRESHOLDS</p>
        </div>
        <span className={styles.tableCount}>
          {thresholds.length} Registros
        </span>
      </div>

      {loading ? (
        <div className={styles.loadingBox}>
          <Loader2 className={styles.loadingSpinner} />
          <span className={styles.loadingText}>Cargando umbrales desde la Base de Datos...</span>
        </div>
      ) : thresholds.length === 0 ? (
        <div className={styles.emptyBox}>
          <p className={styles.emptyText}>No hay umbrales registrados para este equipo.</p>
          <button
            type="button"
            onClick={onOpenCreate}
            className={styles.emptyCreateButton}
          >
            Crear el primer umbral
          </button>
        </div>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th className={styles.tableHeadCellFirst}>ID</th>
                <th className={styles.tableHeadCell}>Métrica</th>
                <th className={styles.tableHeadCell}>Condición Lógica</th>
                <th className={styles.tableHeadCell}>Porcentaje Límite</th>
                <th className={styles.tableHeadCell}>Estado</th>
                <th className={styles.tableHeadCellRight}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {thresholds.map((rule) => {
                let metricIcon = Cpu;
                let metricBadgeClass = styles.metricBadgeCpu;
                let metricLabel = 'CPU';

                if (rule.metric_name === 'ram_usage_pct') {
                  metricIcon = MemoryStick;
                  metricBadgeClass = styles.metricBadgeRam;
                  metricLabel = 'RAM';
                } else if (rule.metric_name === 'disk_usage_pct') {
                  metricIcon = HardDrive;
                  metricBadgeClass = styles.metricBadgeDisk;
                  metricLabel = 'Almacenamiento';
                }

                const IconComp = metricIcon;
                const isActive = Boolean(Number(rule.is_active));

                return (
                  <tr key={rule.threshold_id} className={styles.tableRow}>
                    <td className={styles.cellId}>{rule.threshold_id}</td>
                    <td className={styles.cellDefault}>
                      <span className={`${styles.metricBadge} ${metricBadgeClass}`}>
                        <IconComp className={styles.metricIcon} />
                        {metricLabel}
                      </span>
                    </td>
                    <td className={styles.cellCondition}>
                      {rule.metric_name} {rule.comparison_operator} {rule.threshold_value}%
                    </td>
                    <td className={styles.cellLimit}>
                      {rule.threshold_value}%
                    </td>
                    <td className={styles.cellDefault}>
                      <span className={`${styles.statusBadge} ${
                        isActive ? styles.statusBadgeActive : styles.statusBadgeInactive
                      }`}>
                        {isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className={styles.cellActions}>
                      <div className={styles.actionsGroup}>
                        <button
                          type="button"
                          onClick={() => onOpenEdit(rule)}
                          className={styles.editButton}
                          title="Editar umbral"
                        >
                          <Edit2 className={styles.actionIcon} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteClick(rule.threshold_id)}
                          className={styles.deleteButton}
                          title="Eliminar umbral"
                        >
                          <Trash2 className={styles.actionIcon} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
