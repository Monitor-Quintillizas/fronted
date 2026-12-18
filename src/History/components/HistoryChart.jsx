import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import styles from '../styles/History.module.css';

export default function HistoryChart({ formattedChartData, metricFilter, hostname }) {
  return (
    <section className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <h3 className={styles.chartTitle}>Curva de Telemetría Histórica</h3>
        <p className={styles.chartSubtitle}>
          Muestras obtenidas para <span className={styles.chartHostname}>{hostname}</span>
        </p>
      </div>

      <div className={styles.chartContainer}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={formattedChartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="histCpuGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="histRamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="histDiskGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={{ stroke: '#334155' }} />
            <YAxis stroke="#64748b" fontSize={10} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} axisLine={{ stroke: '#334155' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '0px',
                fontSize: '11px'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />

            {(metricFilter === 'all' || metricFilter === 'cpu') && (
              <Area type="monotone" dataKey="cpu" name="CPU (%)" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#histCpuGrad)" />
            )}
            {(metricFilter === 'all' || metricFilter === 'ram') && (
              <Area type="monotone" dataKey="ram" name="RAM (%)" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#histRamGrad)" />
            )}
            {(metricFilter === 'all' || metricFilter === 'disk') && (
              <Area type="monotone" dataKey="disk" name="Disco (%)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#histDiskGrad)" />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
