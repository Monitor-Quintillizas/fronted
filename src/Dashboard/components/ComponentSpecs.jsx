import React from 'react';
import { getSpecsForTab } from '../utils/specsConfig';
import styles from '../styles/Dashboard.module.css';

const SPEC_TONE_STYLES = {
  emerald: styles.specValueEmerald,
  amber: styles.specValueAmber,
  purple: styles.specValuePurple
};

export default function ComponentSpecs({
  activeTab,
  metrics,
  selectedHost,
  uptimeFormatted
}) {
  const specs = getSpecsForTab(activeTab, metrics, selectedHost, uptimeFormatted);

  return (
    <div className={styles.specsContainer}>
      <div className={styles.specsGrid}>
        {specs.map((item, index) => {
          const toneClass = item.tone ? SPEC_TONE_STYLES[item.tone] : '';
          return (
            <div key={index} className={styles.specItem}>
              <span className={styles.specLabel}>{item.label}</span>
              <span className={`${styles.specValue} ${toneClass}`}>
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
