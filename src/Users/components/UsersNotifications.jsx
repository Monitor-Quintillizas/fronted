import React from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import styles from '../styles/Users.module.css';

export default function UsersNotifications({
  error,
  successMsg,
  onClearError,
  onClearSuccess
}) {
  return (
    <>
      {error && (
        <div className={`${styles.notification} ${styles.notificationError}`}>
          <div className={styles.notificationContent}>
            <AlertTriangle className={styles.notificationIcon} />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={onClearError}
            className={styles.notificationCloseError}
          >
            <X className={styles.notificationCloseIcon} />
          </button>
        </div>
      )}

      {successMsg && (
        <div className={`${styles.notification} ${styles.notificationSuccess}`}>
          <div className={styles.notificationContent}>
            <CheckCircle2 className={styles.notificationIcon} />
            <span>{successMsg}</span>
          </div>
          <button
            type="button"
            onClick={onClearSuccess}
            className={styles.notificationCloseSuccess}
          >
            <X className={styles.notificationCloseIcon} />
          </button>
        </div>
      )}
    </>
  );
}
