import React from 'react';
import UserRow from './UserRow';
import styles from '../styles/Users.module.css';

export default function UsersTable({ usersList, onDeleteClick }) {
  return (
    <section className={styles.tableSection}>
      <div className={styles.tableHeader}>
        <h3 className={styles.tableTitle}>
          <span>Cuentas de Usuario Activas</span>
        </h3>
        <span className={styles.dbStatus}>
          Base de Datos: <span className={styles.dbConnected}>Conectada</span>
        </span>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.tableHeadRow}>
              <th className={styles.tableHeadCell}>Usuario</th>
              <th className={styles.tableHeadCell}>Estado</th>
              <th className={styles.tableHeadCell}>Rol</th>
              <th className={styles.tableHeadCell}>Equipo Monitoreado</th>
              <th className={styles.tableHeadCell}>Carga CPU</th>
              <th className={styles.tableHeadCell}>Carga RAM</th>
              <th className={styles.tableHeadCell}>Última Actividad</th>
              <th className={styles.tableHeadCellRight}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usersList.length === 0 ? (
              <tr>
                <td colSpan="8" className={styles.emptyCell}>
                  No se encontraron cuentas registradas.
                </td>
              </tr>
            ) : (
              usersList.map((user) => (
                <UserRow
                  key={user.user_id}
                  user={user}
                  onDeleteClick={onDeleteClick}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
