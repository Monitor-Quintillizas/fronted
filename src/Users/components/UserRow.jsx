import React from 'react';
import { Trash2, Server } from 'lucide-react';
import styles from '../styles/Users.module.css';

export default function UserRow({ user, onDeleteClick }) {
  const {
    isMe,
    isUserAdmin,
    isPrimaryAdmin,
    canDelete,
    username,
    email,
    is_online,
    current_host,
    last_cpu,
    cpuPercentage,
    isCpuHigh,
    last_ram,
    ramPercentage,
    isRamHigh,
    lastActivity,
    initials
  } = user;

  return (
    <tr className={`${styles.userRow} ${isMe ? styles.userRowMe : ''}`}>
      {/* Usuario */}
      <td className={styles.cell}>
        <div className={styles.userCellInner}>
          <div
            className={`${styles.avatar} ${
              isUserAdmin ? styles.avatarAdmin : styles.avatarUser
            }`}
          >
            {initials}
          </div>
          <div>
            <div className={styles.usernameRow}>
              <span className={styles.usernameText}>{username}</span>
              {isMe && (
                <span className={styles.meBadge}>
                  Tú
                </span>
              )}
            </div>
            <span className={styles.emailText}>{email}</span>
          </div>
        </div>
      </td>

      {/* Estado */}
      <td className={styles.cell}>
        {is_online ? (
          <span className={styles.statusOnline}>
            <span className={styles.statusOnlineDot} />
            En línea
          </span>
        ) : (
          <span className={styles.statusOffline}>
            <span className={styles.statusOfflineDot} />
            Inactivo
          </span>
        )}
      </td>

      {/* Rol */}
      <td className={styles.cell}>
        <span
          className={`${styles.roleBadge} ${
            isUserAdmin ? styles.roleAdmin : styles.roleUser
          }`}
        >
          {isUserAdmin ? 'Administrador' : 'Usuario'}
        </span>
      </td>

      {/* Equipo */}
      <td className={styles.cellHost}>
        <div className={styles.hostInner}>
          <Server className={styles.hostIcon} />
          <span>{current_host || 'Mi Computadora'}</span>
        </div>
      </td>

      {/* CPU */}
      <td className={styles.cell}>
        <div className={styles.metricBox}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>CPU</span>
            <span className={styles.metricValue}>{last_cpu}%</span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={`${styles.progressFill} ${
                isCpuHigh ? styles.progressHigh : styles.progressCpuNormal
              }`}
              style={{ width: `${cpuPercentage}%` }}
            />
          </div>
        </div>
      </td>

      {/* RAM */}
      <td className={styles.cell}>
        <div className={styles.metricBox}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>RAM</span>
            <span className={styles.metricValue}>{last_ram}%</span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={`${styles.progressFill} ${
                isRamHigh ? styles.progressHigh : styles.progressRamNormal
              }`}
              style={{ width: `${ramPercentage}%` }}
            />
          </div>
        </div>
      </td>

      {/* Última Actividad */}
      <td className={styles.cellActivity}>
        {lastActivity}
      </td>

      {/* Acciones */}
      <td className={styles.cellActions}>
        {isPrimaryAdmin ? (
          <span className={styles.primaryAdminText}>Admin Principal</span>
        ) : canDelete ? (
          <button
            type="button"
            onClick={() => onDeleteClick(user)}
            className={styles.deleteRowButton}
          >
            <Trash2 className={styles.deleteRowIcon} />
            <span>{isMe ? 'Eliminar cuenta' : 'Eliminar'}</span>
          </button>
        ) : (
          <span className={styles.noActionDash}>-</span>
        )}
      </td>
    </tr>
  );
}
