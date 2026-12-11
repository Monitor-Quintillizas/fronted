import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function FormMessage({ type, message }) {
  if (!message) return null;

  if (type === 'success') {
    return (
      <div className={`${styles.messageBox} ${styles.messageSuccess}`}>
        <CheckCircle2 className={styles.messageIcon} />
        <div className={styles.messageContent}>
          <span className={styles.messageTitleSuccess}>¡Correcto!</span>
          {message}
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.messageBox} ${styles.messageError}`}>
      <AlertCircle className={styles.messageIcon} />
      <div className={styles.messageContent}>
        <span className={styles.messageTitleError}>Aviso</span>
        {message}
      </div>
    </div>
  );
}
