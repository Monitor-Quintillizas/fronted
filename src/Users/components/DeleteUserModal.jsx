import React from 'react';
import { AlertTriangle, RefreshCw, Trash2 } from 'lucide-react';
import styles from '../styles/Users.module.css';

export default function DeleteUserModal({
  userToDelete,
  isDeleting,
  onCancel,
  onConfirm
}) {
  if (!userToDelete) return null;

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalCard}>
        <div className={styles.modalHeader}>
          <div className={styles.modalIconWrap}>
            <AlertTriangle className={styles.modalIcon} />
          </div>
          <div>
            <h3 className={styles.modalTitle}>¿Confirmar Eliminación?</h3>
            <span className={styles.modalSubtitle}>Esta acción no se puede deshacer</span>
          </div>
        </div>

        <p className={styles.modalBodyText}>
          Estás a punto de eliminar de la base de datos la cuenta de{' '}
          <strong className={styles.modalBodyStrong}>{userToDelete.username}</strong> ({userToDelete.email}).
        </p>

        <div className={styles.modalFooter}>
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className={styles.modalCancelButton}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className={styles.modalConfirmButton}
          >
            {isDeleting ? (
              <>
                <RefreshCw className={styles.modalActionSpinner} />
                <span>Eliminando...</span>
              </>
            ) : (
              <>
                <Trash2 className={styles.modalActionIcon} />
                <span>Eliminar Cuenta</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
