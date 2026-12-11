import React from 'react';
import { User, Lock, ArrowRight, Loader2 } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function LoginForm({
  username,
  onChangeUsername,
  password,
  onChangePassword,
  loading,
  onSubmit,
  onSwitchToRegister,
  onSwitchToRecover
}) {
  return (
    <form onSubmit={onSubmit} className={styles.formLogin}>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Usuario o Correo
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <User className={styles.inputIcon} />
          </div>
          <input
            type="text"
            value={username}
            onChange={(e) => onChangeUsername(e.target.value)}
            placeholder="ej. admin"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <div className={styles.labelRow}>
          <label className={styles.label}>
            Contraseña
          </label>
          <button
            type="button"
            onClick={onSwitchToRecover}
            className={styles.forgotButton}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <Lock className={styles.inputIcon} />
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => onChangePassword(e.target.value)}
            placeholder="••••••••••••"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`${styles.submitButton} ${styles.submitPrimary}`}
      >
        {loading ? (
          <>
            <Loader2 className={styles.spinnerIcon} />
            <span>Verificando...</span>
          </>
        ) : (
          <>
            <span>Iniciar Sesión</span>
            <ArrowRight className={styles.iconSmall} />
          </>
        )}
      </button>

      <div className={styles.switchRow}>
        <button
          type="button"
          onClick={onSwitchToRegister}
          className={styles.switchButton}
        >
          ¿No tienes cuenta? <span className={styles.switchHighlight}>Regístrate</span>
        </button>
      </div>
    </form>
  );
}
