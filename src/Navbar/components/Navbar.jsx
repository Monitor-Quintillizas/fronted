import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ChevronDown } from 'lucide-react';
import HostSelector from './HostSelector';
import ProfileMenu from './ProfileMenu';
import DeleteAccountModal from './DeleteAccountModal';
import styles from '../styles/Navbar.module.css';

export default function Navbar({
  user,
  isAdmin,
  navLinks,
  currentPath,
  showProfileMenu,
  toggleProfileMenu,
  closeProfileMenu,
  showDeleteModal,
  openDeleteModal,
  closeDeleteModal,
  isDeleting,
  deleteError,
  handleLogout,
  handleDeleteOwnAccount,
  syncTime,
  hostSelectorProps
}) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          {/* Brand Logo & Windows Task Manager-Style Navigation */}
          <div className={styles.brandSection}>
            <Link to="/" className={styles.brandLink}>
              <div className={styles.brandIconBox}>
                <Cpu className={styles.iconMedium} />
              </div>
              <div>
                <span className={styles.brandTitle}>
                  Administrador de tareas
                  <span className={styles.brandBadge}>
                    Windows
                  </span>
                </span>
                <p className={styles.brandSubtitle}>Monitor de Rendimiento • v2.0</p>
              </div>
            </Link>

            {/* Navigation Tabs */}
            <nav className={styles.navTabs}>
              {navLinks.map((item) => {
                const isActive = currentPath === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                  >
                    <Icon className={styles.iconSmall} />
                    <span>{item.label}</span>
                    {item.path === '/users' && isAdmin && (
                      <span className={styles.adminPulseDot} />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls: Host Selector, Sync Clock, User Profile Dropdown */}
          <div className={styles.rightControls}>
            {/* Host Selector (only if props are present) */}
            {hostSelectorProps && (
              <HostSelector {...hostSelectorProps} />
            )}

            {/* Sync Clock */}
            {syncTime && (
              <div className={styles.syncClock}>
                <span className={styles.syncDot} />
                <span className={styles.syncLabel}>Sinc:</span>
                <span className={styles.syncValue}>{syncTime}</span>
              </div>
            )}

            {/* User Profile Menu */}
            <div className={styles.profileWrapper}>
              <button
                type="button"
                onClick={toggleProfileMenu}
                className={styles.profileButton}
              >
                <div
                  className={`${styles.avatar} ${isAdmin ? styles.avatarAdmin : styles.avatarOperator}`}
                >
                  {user?.username ? user.username.slice(0, 1).toUpperCase() : 'U'}
                </div>
                <div className={styles.profileMeta}>
                  <span className={styles.profileName}>
                    {user?.username || 'Usuario'}
                  </span>
                  <span
                    className={`${styles.profileRole} ${isAdmin ? styles.roleAdmin : styles.roleOperator}`}
                  >
                    {isAdmin ? '★ Administrador' : '● Operador'}
                  </span>
                </div>
                <ChevronDown className={styles.chevronMuted} />
              </button>

              {/* Dropdown Menu */}
              {showProfileMenu && (
                <ProfileMenu
                  user={user}
                  isAdmin={isAdmin}
                  closeMenu={closeProfileMenu}
                  onOpenDeleteModal={openDeleteModal}
                  onLogout={handleLogout}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Modal para Eliminar Propia Cuenta */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        username={user?.username}
        isDeleting={isDeleting}
        deleteError={deleteError}
        onCancel={closeDeleteModal}
        onConfirm={handleDeleteOwnAccount}
      />
    </>
  );
}
