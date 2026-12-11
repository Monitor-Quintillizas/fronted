import React from 'react';
import { LogIn, UserPlus, KeyRound } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function ModeSelector({ mode, onSelectMode }) {
  return (
    <div className={styles.modeSelector}>
      <button
        type="button"
        onClick={() => onSelectMode('login')}
        className={`${styles.modeButton} ${mode === 'login' ? styles.modeButtonActive : ''}`}
      >
        <LogIn className={styles.iconSmall} />
        <span>Iniciar Sesión</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectMode('register')}
        className={`${styles.modeButton} ${mode === 'register' ? styles.modeButtonActive : ''}`}
      >
        <UserPlus className={styles.iconSmall} />
        <span>Crear Cuenta</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectMode('recover')}
        className={`${styles.modeButton} ${mode === 'recover' ? styles.modeButtonActive : ''}`}
      >
        <KeyRound className={styles.iconSmall} />
        <span>Recuperar</span>
      </button>
    </div>
  );
}
