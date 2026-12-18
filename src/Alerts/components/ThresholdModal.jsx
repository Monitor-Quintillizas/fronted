import React from 'react';
import {
  Sliders,
  X,
  Cpu,
  MemoryStick,
  HardDrive,
  Loader2
} from 'lucide-react';
import styles from '../styles/Alerts.module.css';

export default function ThresholdModal({
  isOpen,
  editingRule,
  selectedHost,
  formMetric,
  formOperator,
  formValue,
  formActive,
  actionLoading,
  onMetricChange,
  onOperatorChange,
  onValueChange,
  onActiveChange,
  onClose,
  onSubmit
}) {
  if (!isOpen) return null;

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalCard}>
        {/* Modal Header */}
        <div className={styles.modalHeader}>
          <div className={styles.modalHeaderLeft}>
            <div className={styles.modalHeaderIconWrap}>
              <Sliders className={styles.modalIcon} />
            </div>
            <div>
              <h3 className={styles.modalTitle}>
                {editingRule ? 'Modificar Umbral de Alerta' : 'Crear Umbral en Base de Datos'}
              </h3>
              <p className={styles.modalSubtitle}>
                Host: <span className={styles.modalHostname}>{selectedHost.hostname}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={styles.modalCloseButton}
          >
            <X className={styles.modalIcon} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={onSubmit} className={styles.modalForm}>
          {/* Selector Visual de Métrica */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Métrica a Supervisar</label>
            <div className={styles.metricGrid}>
              <button
                type="button"
                onClick={() => onMetricChange('cpu_usage_pct')}
                className={`${styles.metricOption} ${
                  formMetric === 'cpu_usage_pct' ? styles.metricOptionCpuActive : ''
                }`}
              >
                <Cpu className={styles.metricOptionIcon} />
                <span>CPU</span>
              </button>

              <button
                type="button"
                onClick={() => onMetricChange('ram_usage_pct')}
                className={`${styles.metricOption} ${
                  formMetric === 'ram_usage_pct' ? styles.metricOptionRamActive : ''
                }`}
              >
                <MemoryStick className={styles.metricOptionIcon} />
                <span>RAM</span>
              </button>

              <button
                type="button"
                onClick={() => onMetricChange('disk_usage_pct')}
                className={`${styles.metricOption} ${
                  formMetric === 'disk_usage_pct' ? styles.metricOptionDiskActive : ''
                }`}
              >
                <HardDrive className={styles.metricOptionIcon} />
                <span>Disco</span>
              </button>
            </div>
          </div>

          {/* Operador de Comparación */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Operador de Comparación</label>
            <select
              value={formOperator}
              onChange={(e) => onOperatorChange(e.target.value)}
              className={styles.operatorSelect}
            >
              <option value=">">Mayor que (&gt;)</option>
              <option value=">=">Mayor o igual que (&gt;=)</option>
              <option value="<">Menor que (&lt;)</option>
              <option value="<=">Menor o igual que (&lt;=)</option>
              <option value="=">Igual a (=)</option>
            </select>
          </div>

          {/* Slider de Porcentaje Límite */}
          <div className={styles.formGroupRange}>
            <div className={styles.rangeHeader}>
              <label className={styles.formLabel}>Porcentaje Límite (%)</label>
              <span className={`${styles.rangeValue} ${
                formValue >= 80 ? styles.rangeValueHigh : styles.rangeValueNormal
              }`}>
                {formValue}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="99"
              value={formValue}
              onChange={(e) => onValueChange(Number(e.target.value))}
              className={styles.rangeInput}
            />
          </div>

          {/* Estado Activo (para editar) */}
          {editingRule && (
            <div className={styles.checkboxRow}>
              <input
                type="checkbox"
                id="isActive"
                checked={formActive}
                onChange={(e) => onActiveChange(e.target.checked)}
                className={styles.checkboxInput}
              />
              <label htmlFor="isActive" className={styles.checkboxLabel}>
                Regla Activa
              </label>
            </div>
          )}

          {/* Botones de Acción */}
          <div className={styles.modalFooter}>
            <button
              type="button"
              onClick={onClose}
              disabled={actionLoading}
              className={styles.cancelButton}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={actionLoading}
              className={styles.saveButton}
            >
              {actionLoading ? <Loader2 className={styles.saveSpinner} /> : null}
              <span>{editingRule ? 'Guardar Cambios' : 'Crear Umbral'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
