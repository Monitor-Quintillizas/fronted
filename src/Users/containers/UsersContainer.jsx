import React from 'react';
import NavbarContainer from '../../Navbar/containers/NavbarContainer';
import { useUsers } from '../utils/useUsers';
import UsersNotifications from '../components/UsersNotifications';
import UsersSummary from '../components/UsersSummary';
import UsersTable from '../components/UsersTable';
import DeleteUserModal from '../components/DeleteUserModal';
import { Users as UsersIcon, RefreshCw } from 'lucide-react';
import styles from '../styles/Users.module.css';

export default function UsersContainer() {
  const {
    currentUser,
    isAdmin,
    usersList,
    totalUsers,
    onlineUsers,
    loading,
    refetch,
    error,
    successMsg,
    userToDelete,
    isDeleting,
    handleOpenDelete,
    handleCloseDelete,
    handleConfirmDelete,
    handleClearError,
    handleClearSuccess
  } = useUsers();

  return (
    <div className={styles.page}>
      {/* Fondo con Wallpaper de Pantalla */}
      <div className={styles.wallpaper}>
        <img
          src="/backgrounds/quintuplets_master.jpg"
          alt="Wallpaper"
          className={styles.wallpaperImage}
        />
        <div className={styles.wallpaperOverlay} />
      </div>

      <div className={styles.contentLayer}>
        <NavbarContainer />

        <main className={styles.main}>
          {/* Encabezado */}
          <div className={styles.headerRibbon}>
            <div className={styles.headerLeft}>
              <div className={styles.headerIconWrap}>
                <UsersIcon className={styles.headerIcon} />
              </div>
              <div>
                <h1 className={styles.pageTitle}>
                  Cuentas de Usuario & Rendimiento
                  {isAdmin && (
                    <span className={styles.adminBadge}>
                      Panel Admin
                    </span>
                  )}
                </h1>
                <p className={styles.pageSubtitle}>
                  Supervisión de sesiones activas y consumo de recursos por cuenta
                </p>
              </div>
            </div>

            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={() => refetch()}
                className={styles.refreshButton}
              >
                <RefreshCw className={loading ? styles.refreshIconSpin : styles.refreshIcon} />
                <span>Actualizar</span>
              </button>
            </div>
          </div>

          {/* Notificaciones */}
          <UsersNotifications
            error={error}
            successMsg={successMsg}
            onClearError={handleClearError}
            onClearSuccess={handleClearSuccess}
          />

          {/* Tarjetas Resumen */}
          <UsersSummary
            totalUsers={totalUsers}
            onlineUsers={onlineUsers}
            currentUser={currentUser}
            isAdmin={isAdmin}
          />

          {/* Tabla de Usuarios */}
          <UsersTable
            usersList={usersList}
            onDeleteClick={handleOpenDelete}
          />
        </main>
      </div>

      {/* Modal de Eliminación */}
      <DeleteUserModal
        userToDelete={userToDelete}
        isDeleting={isDeleting}
        onCancel={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
