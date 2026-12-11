import React from 'react';
import { User, Mail, Lock, UserPlus, Loader2 } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function RegisterForm({
  username,
  onChangeUsername,
  email,
  onChangeEmail,
  password,
  onChangePassword,
  confirmPassword,
  onChangeConfirmPassword,
  loading,
  onSubmit,
  onSwitchToLogin
}) {
  return (
    <form onSubmit={onSubmit} className={styles.formCompact}>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Nombre de Usuario <span className={styles.requiredMark}>*</span>
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <User className={styles.inputIcon} />
          </div>
          <input
            type="text"
            value={username}
            onChange={(e) => onChangeUsername(e.target.value)}
            placeholder="ej. adrian_sistemas"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Correo Electrónico
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <Mail className={styles.inputIcon} />
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
            placeholder="ej. usuario@itesi.edu.mx"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Contraseña <span className={styles.requiredMark}>*</span>
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <Lock className={styles.inputIcon} />
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => onChangePassword(e.target.value)}
            placeholder="Mínimo 4 caracteres"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Confirmar Contraseña <span className={styles.requiredMark}>*</span>
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <Lock className={styles.inputIcon} />
          </div>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => onChangeConfirmPassword(e.target.value)}
            placeholder="Repite tu contraseña"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`${styles.submitButton} ${styles.submitRegister}`}
      >
        {loading ? (
          <>
            <Loader2 className={styles.spinnerIcon} />
            <span>Guardando...</span>
          </>
        ) : (
          <>
            <UserPlus className={styles.iconSmall} />
            <span>Crear Cuenta</span>
          </>
        )}
      </button>

      <div className={styles.switchRow}>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className={styles.switchButton}
        >
          ¿Ya tienes cuenta? <span className={styles.switchHighlight}>Inicia sesión</span>
        </button>
      </div>
    </form>
  );
}
