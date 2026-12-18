import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import styles from '../styles/Alerts.module.css';

export default function StatusMessage({ statusMessage }) {
  if (!statusMessage || !statusMessage.text) return null;

  const isError = statusMessage.type === 'error';

  return (
    <div
      className={`${styles.statusMessage} ${isError ? styles.statusError : styles.statusSuccess}`}
    >
      {isError ? (
        <AlertCircle className={styles.statusIcon} />
      ) : (
        <CheckCircle2 className={styles.statusIcon} />
      )}
      <span>{statusMessage.text}</span>
    </div>
  );
}
