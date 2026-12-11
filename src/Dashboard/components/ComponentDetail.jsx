import React from 'react';
import ComponentChart from './ComponentChart';
import ComponentSpecs from './ComponentSpecs';
import styles from '../styles/Dashboard.module.css';

const DETAIL_BORDER_STYLES = {
  cpu: styles.detailBorderCpu,
  ram: styles.detailBorderRam,
  disk: styles.detailBorderDisk,
  net: styles.detailBorderNet,
  gpu: styles.detailBorderGpu
};

const DETAIL_BADGE_STYLES = {
  cpu: styles.detailBadgeCpu,
  ram: styles.detailBadgeRam,
  disk: styles.detailBadgeDisk,
  net: styles.detailBadgeNet,
  gpu: styles.detailBadgeGpu
};

export default function ComponentDetail({
  currentTheme,
  liveChartData,
  activeTab,
  metrics,
  selectedHost,
  uptimeFormatted
}) {
  const borderClass = DETAIL_BORDER_STYLES[currentTheme.id] || styles.detailBorderCpu;
  const badgeClass = DETAIL_BADGE_STYLES[currentTheme.id] || styles.detailBadgeCpu;

  return (
    <div className={`${styles.detailCard} ${borderClass}`}>
      {/* Encabezado del Componente */}
      <div className={styles.detailHeader}>
        <div>
          <div className={styles.detailTitleRow}>
            <h2 className={styles.detailTitle}>
              {currentTheme.title}
            </h2>
            <span className={`${styles.detailBadge} ${badgeClass}`}>
              {currentTheme.subtitle}
            </span>
          </div>
          <p className={styles.detailFullName}>{currentTheme.fullName}</p>
        </div>

        <div className={styles.detailCurrentBox}>
          <span className={styles.detailCurrentLabel}>
            {currentTheme.unit === '%' ? 'Utilización' : 'Tráfico actual'}
          </span>
          <span
            className={styles.detailCurrentValue}
            style={{ color: currentTheme.colorLight }}
          >
            {currentTheme.currentValue}{currentTheme.unit}
          </span>
        </div>
      </div>

      {/* Gráfica de 60 Segundos */}
      <ComponentChart liveChartData={liveChartData} currentTheme={currentTheme} />

      {/* Especificaciones Técnicas */}
      <ComponentSpecs
        activeTab={activeTab}
        metrics={metrics}
        selectedHost={selectedHost}
        uptimeFormatted={uptimeFormatted}
      />
    </div>
  );
}
