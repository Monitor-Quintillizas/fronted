import React from 'react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import styles from '../styles/Dashboard.module.css';

const ACTIVE_TAB_STYLES = {
  cpu: styles.tabActiveCpu,
  ram: styles.tabActiveRam,
  disk: styles.tabActiveDisk,
  net: styles.tabActiveNet,
  gpu: styles.tabActiveGpu
};

export default function ComponentList({
  componentsConfig,
  activeTab,
  onSelectTab,
  metrics,
  liveChartData
}) {
  return (
    <div className={styles.componentList}>
      {Object.values(componentsConfig).map((tab) => {
        const isSelected = activeTab === tab.id;
        const activeStyle = ACTIVE_TAB_STYLES[tab.id] || styles.tabActiveCpu;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`${styles.tabButton} ${isSelected ? activeStyle : ''}`}
          >
            {isSelected && (
              <div
                className={styles.tabActiveBar}
                style={{ backgroundColor: tab.color }}
              />
            )}

            <div className={styles.tabInfo}>
              <div className={styles.tabTitleRow}>
                <span className={styles.tabTitle}>{tab.title}</span>
                <span className={styles.tabSubtitle}>({tab.subtitle})</span>
              </div>
              <div className={styles.tabValue}>
                {tab.id === 'cpu'
                  ? `${metrics?.cpu_usage_pct ?? 0}%`
                  : tab.id === 'ram'
                  ? `${metrics?.ram_usage_pct ?? 0}%`
                  : tab.id === 'disk'
                  ? `${metrics?.disk_usage_pct ?? 0}%`
                  : tab.id === 'net'
                  ? metrics?.net_sent_kbps != null || metrics?.net_recv_kbps != null
                    ? `${((Number(metrics?.net_sent_kbps) || 0) + (Number(metrics?.net_recv_kbps) || 0)).toFixed(1)} Kbps`
                    : 'N/D'
                  : metrics?.gpu_usage_pct != null
                  ? `${metrics.gpu_usage_pct}%`
                  : 'N/D'}
              </div>
              <div className={styles.tabSubtext}>
                {tab.id === 'cpu'
                  ? `${metrics?.cpu_cores_logical ?? '--'} Hilos${metrics?.cpu_freq_ghz != null ? ` • ${Number(metrics.cpu_freq_ghz).toFixed(2)} GHz` : ''}`
                  : tab.id === 'ram'
                  ? `${metrics?.ram_used_mb != null ? (metrics.ram_used_mb / 1024).toFixed(1) : '--'} / ${metrics?.ram_total_mb != null ? (metrics.ram_total_mb / 1024).toFixed(1) : '--'} GB`
                  : tab.id === 'disk'
                  ? `${metrics?.disk_used_gb ?? '--'} / ${metrics?.disk_total_gb ?? '--'} GB`
                  : tab.id === 'net'
                  ? metrics?.net_sent_kbps != null || metrics?.net_recv_kbps != null
                    ? `S: ${metrics?.net_sent_kbps ?? 0} • R: ${metrics?.net_recv_kbps ?? 0} Kbps`
                    : 'Sin lecturas de red'
                  : metrics?.gpu_vram_total_mb != null
                  ? `${((Number(metrics?.gpu_vram_used_mb) || 0) / 1024).toFixed(1)} / ${(Number(metrics.gpu_vram_total_mb) / 1024).toFixed(1)} GB VRAM`
                  : metrics?.gpu_name || 'Sin lecturas de GPU'}
              </div>
            </div>

            <div className={styles.tabSparkline}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={liveChartData}>
                  <Area
                    type="monotone"
                    dataKey={tab.sparkKey}
                    stroke={tab.color}
                    strokeWidth={1.5}
                    fill={tab.color}
                    fillOpacity={0.15}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </button>
        );
      })}
    </div>
  );
}
