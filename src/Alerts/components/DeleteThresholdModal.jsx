import React from 'react';
import { Trash2, Loader2 } from 'lucide-react';
import styles from '../styles/Alerts.module.css';

export default function DeleteThresholdModal({
  deletingRuleId,
  actionLoading,
  onCancel,
  onConfirm
}) {
  if (!deletingRuleId) return null;

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.deleteModalCard}>
        <div className={styles.deleteIconWrap}>
          <Trash2 className={styles.deleteIcon} />
        </div>

        <div>
          <h4 className={styles.deleteTitle}>¿Confirmas la eliminación del umbral?</h4>
          <p className={styles.deleteText}>
            Esta acción ejecutará una eliminación en la Base de Datos para el registro ID #{deletingRuleId}.
          </p>
        </div>

        <div className={styles.deleteActions}>
          <button
            type="button"
            onClick={onCancel}
            disabled={actionLoading}
            className={styles.deleteCancelButton}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={actionLoading}
            className={styles.deleteConfirmButton}
          >
            {actionLoading ? <Loader2 className={styles.deleteSpinner} /> : null}
            <span>Sí, Eliminar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
