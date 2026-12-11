import React from 'react';
import MetricCard from './MetricCard';
import styles from '../styles/Dashboard.module.css';

export default function CardsView({ metrics }) {
  return (
    <section className={styles.cardsGrid}>
      <MetricCard
        type="cpu"
        title="Carga de CPU"
        value={`${metrics?.cpu_usage_pct ?? 0}%`}
        percentage={metrics ? Number(metrics.cpu_usage_pct) : 0}
        subtitle={`${metrics?.cpu_cores_logical ?? '--'} Hilos • ${metrics?.cpu_cores_physical ?? '--'} Núcleos`}
        details={[
          { label: 'Procesadores', value: `${metrics?.cpu_cores_logical ?? 'N/D'}` },
          { label: 'Frecuencia', value: metrics?.cpu_freq_ghz != null ? `${Number(metrics.cpu_freq_ghz).toFixed(2)} GHz` : 'N/D' }
        ]}
        trend={null}
        trendUp={metrics ? metrics.cpu_usage_pct > 70 : false}
        threshold={80}
      />

      <MetricCard
        type="ram"
        title="Memoria RAM"
        value={`${metrics?.ram_usage_pct ?? 0}%`}
        percentage={metrics ? Number(metrics.ram_usage_pct) : 0}
        subtitle={`${metrics?.ram_used_mb != null ? (metrics.ram_used_mb / 1024).toFixed(1) + ' GB' : '-- GB'} de ${metrics?.ram_total_mb != null ? (metrics.ram_total_mb / 1024).toFixed(1) + ' GB' : '-- GB'}`}
        details={[
          { label: 'Libre', value: metrics?.ram_free_mb != null ? `${(metrics.ram_free_mb / 1024).toFixed(1)} GB` : 'N/D' },
          { label: 'Ocupación', value: `${metrics?.ram_usage_pct ?? 0}%` }
        ]}
        trend={null}
        trendUp={false}
        threshold={85}
      />

      <MetricCard
        type="disk"
        title="Almacenamiento (Disco)"
        value={`${metrics?.disk_usage_pct ?? 0}%`}
        percentage={metrics ? Number(metrics.disk_usage_pct) : 0}
        subtitle={`${metrics?.disk_used_gb ?? '--'} GB de ${metrics?.disk_total_gb ?? '--'} GB`}
        details={[
          { label: 'Libre', value: metrics?.disk_free_gb != null ? `${metrics.disk_free_gb} GB` : 'N/D' },
          { label: 'Uso', value: `${metrics?.disk_usage_pct ?? 0}%` }
        ]}
        trend={null}
        trendUp={false}
        threshold={90}
      />
    </section>
  );
}
