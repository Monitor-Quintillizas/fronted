import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import styles from '../styles/Dashboard.module.css';

export default function ComponentChart({ liveChartData, currentTheme }) {
  const isPercent = currentTheme.unit === '%';

  return (
    <div className={styles.chartSection}>
      <div className={styles.chartMetaRow}>
        <span>{isPercent ? '100%' : 'Tráfico (Kbps)'}</span>
        <span>Ventana de 60 segundos</span>
      </div>

      <div className={styles.chartCanvasBox}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={liveChartData}>
            <defs>
              <linearGradient id={currentTheme.gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={currentTheme.color} stopOpacity={0.35} />
                <stop offset="95%" stopColor={currentTheme.color} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 2" stroke="var(--color-border-strong)" opacity={0.35} />
            <XAxis dataKey="time" hide />
            <YAxis domain={isPercent ? [0, 100] : [0, 'auto']} hide />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border-strong)',
                borderRadius: '0px',
                color: 'var(--color-text)',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)'
              }}
              formatter={(val) => [`${val}${currentTheme.unit}`, currentTheme.title]}
            />
            <Area
              type="monotone"
              dataKey={currentTheme.sparkKey}
              stroke={currentTheme.color}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#${currentTheme.gradientId})`}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className={styles.chartZeroLabel}>
          {isPercent ? '0%' : '0 Kbps'}
        </div>
      </div>
    </div>
  );
}
