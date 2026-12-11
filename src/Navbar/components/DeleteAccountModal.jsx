import React from 'react';
import { AlertTriangle, RefreshCw, Trash2 } from 'lucide-react';
import styles from '../styles/Navbar.module.css';

export default function DeleteAccountModal({
  isOpen,
  username,
  isDeleting,
  deleteError,
  onCancel,
  onConfirm
}) {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalCard}>
        <div className={styles.modalHeader}>
          <div className={styles.modalIconBox}>
            <AlertTriangle className={styles.modalIcon} />
          </div>
          <div>
            <h3 className={styles.modalTitle}>¿Eliminar tu cuenta?</h3>
            <span className={styles.modalSubtitle}>Esta acción borrará tus datos definitivamente</span>
          </div>
        </div>

        {deleteError && (
          <div className={styles.modalError}>
            {deleteError}
          </div>
        )}

        <p className={styles.modalBody}>
          ¿Estás seguro de que deseas eliminar permanentemente la cuenta de{' '}
          <strong className={styles.modalUsername}>{username}</strong>? Se cerrará tu sesión de inmediato y no podrás recuperarla.
        </p>

        <div className={styles.modalActions}>
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className={styles.cancelButton}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className={styles.confirmDeleteButton}
          >
            {isDeleting ? (
              <>
                <RefreshCw className={styles.spinnerIcon} />
                <span>Eliminando...</span>
              </>
            ) : (
              <>
                <Trash2 className={styles.iconSmall} />
                <span>Eliminar mi Cuenta</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
