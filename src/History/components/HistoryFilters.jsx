import React from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import styles from '../styles/History.module.css';

export default function HistoryFilters({
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  metricFilter,
  onMetricFilterChange,
  onSubmit,
  loading,
  validationError
}) {
  return (
    <section className={styles.filtersCard}>
      <form onSubmit={onSubmit} className={styles.filtersForm}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>
            Fecha y Hora Inicio
          </label>
          <input
            type="datetime-local"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className={styles.fieldInput}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>
            Fecha y Hora Fin
          </label>
          <input
            type="datetime-local"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className={styles.fieldInput}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>
            Métrica a Mostrar
          </label>
          <select
            value={metricFilter}
            onChange={(e) => onMetricFilterChange(e.target.value)}
            className={styles.fieldSelect}
          >
            <option value="all">Todas las Métricas</option>
            <option value="cpu">CPU (Rojo)</option>
            <option value="ram">RAM (Azul)</option>
            <option value="disk">Almacenamiento (Verde)</option>
          </select>
        </div>

        <div className={styles.submitRow}>
          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? (
              <>
                <Loader2 className={styles.buttonIconSpin} />
                <span>Consultando...</span>
              </>
            ) : (
              <>
                <Search className={styles.buttonIcon} />
                <span>Consultar Historial</span>
              </>
            )}
          </button>
        </div>
      </form>

      {validationError && (
        <div className={styles.validationError}>
          <AlertCircle className={styles.validationErrorIcon} />
          <span>{validationError}</span>
        </div>
      )}
    </section>
  );
}
