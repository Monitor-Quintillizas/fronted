import React from 'react';
import { User, Mail, Lock, KeyRound, Loader2 } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function RecoverForm({
  username,
  onChangeUsername,
  email,
  onChangeEmail,
  newPassword,
  onChangeNewPassword,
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
          Correo Electrónico Registrado <span className={styles.requiredMark}>*</span>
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
          Nueva Contraseña <span className={styles.requiredMark}>*</span>
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <Lock className={styles.inputIcon} />
          </div>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => onChangeNewPassword(e.target.value)}
            placeholder="Mínimo 4 caracteres"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Confirmar Nueva Contraseña <span className={styles.requiredMark}>*</span>
        </label>
        <div className={styles.inputWrapper}>
          <div className={styles.inputIconWrapper}>
            <Lock className={styles.inputIcon} />
          </div>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => onChangeConfirmPassword(e.target.value)}
            placeholder="Repite tu nueva contraseña"
            disabled={loading}
            className={styles.input}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`${styles.submitButton} ${styles.submitRecover}`}
      >
        {loading ? (
          <>
            <Loader2 className={styles.spinnerIcon} />
            <span>Actualizando...</span>
          </>
        ) : (
          <>
            <KeyRound className={styles.iconSmall} />
            <span>Restablecer Contraseña</span>
          </>
        )}
      </button>

      <div className={styles.switchRow}>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className={styles.switchButton}
        >
          ¿Recordaste tu contraseña? <span className={styles.switchHighlight}>Inicia sesión</span>
        </button>
      </div>
    </form>
  );
}
