import React from 'react';
import { Users as UsersIcon, Activity, Shield } from 'lucide-react';
import styles from '../styles/Users.module.css';

export default function UsersSummary({
  totalUsers,
  onlineUsers,
  currentUser,
  isAdmin
}) {
  return (
    <section className={styles.summaryGrid}>
      <div className={styles.summaryCard}>
        <div>
          <span className={styles.summaryLabel}>Total de Cuentas</span>
          <span className={styles.summaryValue}>
            {totalUsers}
          </span>
        </div>
        <div className={`${styles.summaryIconWrap} ${styles.summaryIconPrimary}`}>
          <UsersIcon className={styles.summaryIcon} />
        </div>
      </div>

      <div className={styles.summaryCard}>
        <div>
          <span className={styles.summaryLabel}>Cuentas en Línea</span>
          <div className={styles.summaryOnlineRow}>
            <span className={styles.summaryOnlineValue}>
              {onlineUsers}
            </span>
            <span className={styles.summaryPulseDot} />
          </div>
        </div>
        <div className={`${styles.summaryIconWrap} ${styles.summaryIconSuccess}`}>
          <Activity className={styles.summaryIcon} />
        </div>
      </div>

      <div className={styles.summaryCard}>
        <div>
          <span className={styles.summaryLabel}>Mi Sesión</span>
          <span className={styles.summarySessionValue}>
            {currentUser?.username} ({isAdmin ? 'Administrador' : 'Usuario'})
          </span>
        </div>
        <div className={`${styles.summaryIconWrap} ${styles.summaryIconPurple}`}>
          <Shield className={styles.summaryIcon} />
        </div>
      </div>
    </section>
  );
}
