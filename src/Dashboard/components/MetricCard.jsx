import React from 'react';
import { AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { calculateValidPercentage, METRIC_CARD_THEMES } from '../utils/metricHelpers';
import styles from '../styles/Dashboard.module.css';

const CARD_THEME_STYLES = {
  cpu: {
    cardHover: styles.metricCardCpu,
    glow: styles.metricGlowCpu,
    iconBox: styles.metricIconCpu,
    badge: styles.metricBadgeCpu,
    bar: styles.metricBarCpu
  },
  ram: {
    cardHover: styles.metricCardRam,
    glow: styles.metricGlowRam,
    iconBox: styles.metricIconRam,
    badge: styles.metricBadgeRam,
    bar: styles.metricBarRam
  },
  disk: {
    cardHover: styles.metricCardDisk,
    glow: styles.metricGlowDisk,
    iconBox: styles.metricIconDisk,
    badge: styles.metricBadgeDisk,
    bar: styles.metricBarDisk
  }
};

export default function MetricCard({
  type = 'cpu',
  title = 'Uso de CPU',
  value = '48.5%',
  percentage = 48.5,
  subtitle = '8 Cores @ 3.60 GHz',
  details = [
    { label: 'Temperatura', value: '54°C' },
    { label: 'Procesos', value: '184' }
  ],
  trend = '+2.4%',
  trendUp = true,
  threshold = 80
}) {
  const currentTheme = METRIC_CARD_THEMES[type] || METRIC_CARD_THEMES.cpu;
  const styleTheme = CARD_THEME_STYLES[type] || CARD_THEME_STYLES.cpu;
  const IconComponent = currentTheme.icon;
  const isHighLoad = percentage >= threshold;
  const validPercentage = calculateValidPercentage(percentage);

  const trendVariant = trendUp
    ? isHighLoad
      ? styles.metricTrendAlert
      : styles.metricTrendNeutral
    : styles.metricTrendDown;

  return (
    <div className={`${styles.metricCard} ${styleTheme.cardHover}`}>
      <div className={`${styles.metricCornerGlow} ${styleTheme.glow}`} />

      <div className={styles.metricTopRow}>
        <div className={styles.metricHeaderGroup}>
          <div className={`${styles.metricIconBox} ${styleTheme.iconBox}`}>
            <IconComponent className={styles.iconMedium} />
          </div>
          <div>
            <h3 className={styles.metricTitle}>{title}</h3>
            <p className={styles.metricSubtitle}>{subtitle}</p>
          </div>
        </div>

        {isHighLoad ? (
          <div className={styles.metricBadgeAlert}>
            <AlertTriangle className={styles.iconTiny} />
            <span>&gt;{threshold}%</span>
          </div>
        ) : (
          <div className={`${styles.metricBadgeNormal} ${styleTheme.badge}`}>
            Normal
          </div>
        )}
      </div>

      <div className={styles.metricMiddle}>
        <div className={styles.metricValueRow}>
          <span className={styles.metricValue}>{value}</span>
          {trend && (
            <div className={`${styles.metricTrend} ${trendVariant}`}>
              {trendUp ? <TrendingUp className={styles.iconTiny} /> : <TrendingDown className={styles.iconTiny} />}
              <span>{trend}</span>
            </div>
          )}
        </div>

        <div className={styles.metricProgressTrack}>
          <div
            className={`${styles.metricProgressFill} ${
              isHighLoad ? styles.metricBarAlert : styleTheme.bar
            }`}
            style={{ width: `${validPercentage}%` }}
          />
        </div>
      </div>

      {details && details.length > 0 && (
        <div className={styles.metricDetailsGrid}>
          {details.map((item, index) => (
            <div key={index} className={styles.metricDetailRow}>
              <span className={styles.metricDetailLabel}>{item.label}:</span>
              <span className={styles.metricDetailValue}>{item.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
