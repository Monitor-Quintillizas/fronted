import React from 'react';
import { Link } from 'react-router-dom';
import { Users as UsersIcon, Trash2, LogOut } from 'lucide-react';
import styles from '../styles/Navbar.module.css';

export default function ProfileMenu({
  user,
  isAdmin,
  closeMenu,
  onOpenDeleteModal,
  onLogout
}) {
  return (
    <div
      className={styles.profileDropdown}
      onMouseLeave={closeMenu}
    >
      <div className={styles.profileSummary}>
        <span className={styles.connectedLabel}>Conectado como</span>
        <span className={styles.connectedUsername}>{user?.username}</span>
        <span className={styles.connectedRole}>
          Rol: {isAdmin ? 'Administrador Total' : 'Usuario'}
        </span>
      </div>

      <Link
        to="/users"
        onClick={closeMenu}
        className={styles.menuItemLink}
      >
        <UsersIcon className={styles.menuIconPrimary} />
        <span>Panel de Usuarios</span>
      </Link>

      {user?.username !== 'admin' && (
        <button
          type="button"
          onClick={onOpenDeleteModal}
          className={styles.menuItemDanger}
        >
          <Trash2 className={styles.iconSmall} />
          <span>Eliminar mi cuenta</span>
        </button>
      )}

      <button
        type="button"
        onClick={onLogout}
        className={styles.menuItemLogout}
      >
        <LogOut className={styles.iconSmall} />
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
}
