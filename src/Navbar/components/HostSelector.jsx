import React from 'react';
import { Server, ChevronDown, Check } from 'lucide-react';
import { isHostOnline, formatLastSeen } from '../utils/hostStatus';
import styles from '../styles/Navbar.module.css';

export default function HostSelector({
  isOpen,
  hosts,
  current,
  toggleOpen,
  closeDropdown,
  handleSelectHost
}) {
  if (!current) return null;

  const currentOnline = isHostOnline(current);
  const onlineCount = hosts.filter((h) => isHostOnline(h)).length;

  return (
    <div className={styles.hostSelector}>
      {/* Selector Trigger Button */}
      <button
        type="button"
        onClick={toggleOpen}
        className={styles.hostTrigger}
      >
        <div className={styles.hostIconBox}>
          <Server className={styles.iconMedium} />
        </div>

        <div className={styles.hostTriggerInfo}>
          <div className={styles.hostTopRow}>
            <span className={styles.hostLabel}>Equipo:</span>
            <span className={styles.hostName}>
              {current.hostname}
            </span>
            <span
              className={`${styles.statusDot} ${
                currentOnline ? styles.statusDotOnline : styles.statusDotOffline
              }`}
              title={currentOnline ? 'En línea' : 'Desconectado'}
            />
          </div>
          <div className={styles.hostSubRow}>
            <span>{current.ip_address}</span>
            <span>•</span>
            <span className={currentOnline ? styles.statusTextOnline : styles.statusTextOffline}>
              {currentOnline ? 'En línea' : 'Desconectado'}
            </span>
          </div>
        </div>

        <ChevronDown
          className={`${styles.hostChevron} ${isOpen ? styles.hostChevronOpen : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div
            className={styles.dropdownBackdrop}
            onClick={closeDropdown}
          />

          <div className={styles.hostDropdown}>
            <div className={styles.hostDropdownHeader}>
              <span>Equipos Monitoreados</span>
              <span className={styles.hostCountBadge}>
                {onlineCount}/{hosts.length} en línea
              </span>
            </div>

            <div className={styles.hostList}>
              {hosts.length === 0 ? (
                <div className={styles.hostEmpty}>
                  No hay equipos registrados.
                </div>
              ) : (
                hosts.map((host) => {
                  const isSelected = current.host_id === host.host_id;
                  const online = isHostOnline(host);
                  return (
                    <button
                      key={host.host_id}
                      type="button"
                      onClick={() => handleSelectHost(host)}
                      className={`${styles.hostOption} ${isSelected ? styles.hostOptionSelected : ''}`}
                    >
                      <div className={styles.hostOptionBody}>
                        <div className={styles.hostOptionTitleRow}>
                          <span
                            className={`${styles.optionDot} ${
                              online ? styles.optionDotOnline : styles.optionDotOffline
                            }`}
                          />
                          <span className={styles.hostOptionName}>
                            {host.hostname}
                          </span>
                          <span
                            className={`${styles.hostStatusBadge} ${
                              online ? styles.hostStatusBadgeOnline : styles.hostStatusBadgeOffline
                            }`}
                          >
                            {online ? 'En línea' : 'Desconectado'}
                          </span>
                        </div>
                        <div className={styles.hostOptionMeta}>
                          {host.ip_address} • {host.operating_system || 'SO desconocido'} • {formatLastSeen(host)}
                        </div>
                      </div>

                      {isSelected && (
                        <Check className={styles.checkIcon} />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
