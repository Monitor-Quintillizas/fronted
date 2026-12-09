import { useState, useEffect, useRef } from 'react';
import { useGetMetricsQuery } from '../../services/metricsApi';

/**
 * Custom Hook: useMetrics (adaptado a RTK Query)
 * Conserva el buffer de los últimos 30 puntos para la gráfica estilo Administrador de Tareas
 * y distingue lecturas inexistentes (404) de errores de conexión.
 */
export function useMetrics(hostId = null, intervalMs = 2500) {
  const {
    data: res,
    isLoading,
    isFetching,
    isError,
    error: queryError,
    refetch,
  } = useGetMetricsQuery(hostId, {
    pollingInterval: intervalMs,
    skip: !hostId,
  });

  const [liveChartData, setLiveChartData] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [reportedError, setReportedError] = useState(null);

  const consecutiveFailuresRef = useRef(0);
  const lastProcessedStampRef = useRef(null);

  useEffect(() => {
    setLiveChartData([]);
    setLastUpdated(null);
    setReportedError(null);
    consecutiveFailuresRef.current = 0;
    lastProcessedStampRef.current = null;
  }, [hostId]);

  const hasNoReadings = Boolean(isError && queryError?.status === 404);
  const currentMetrics =
    !hasNoReadings && res?.ok && res?.data && res.data.host_id === hostId
      ? res.data
      : null;

  useEffect(() => {
    if (currentMetrics) {
      consecutiveFailuresRef.current = 0;
      setReportedError(null);

      const now = new Date();
      const timeStr = now.toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLastUpdated(timeStr);

      if (res !== lastProcessedStampRef.current && currentMetrics.is_online !== false) {
        lastProcessedStampRef.current = res;
        setLiveChartData((prev) => {
          const netTotalKbps =
            currentMetrics.net_sent_kbps != null || currentMetrics.net_recv_kbps != null
              ? Number(
                  ((Number(currentMetrics.net_sent_kbps) || 0) + (Number(currentMetrics.net_recv_kbps) || 0)).toFixed(1)
                )
              : 0;
          const newPoint = {
            time: timeStr.slice(3, 8),
            cpu: Number(currentMetrics.cpu_usage_pct) || 0,
            ram: Number(currentMetrics.ram_usage_pct) || 0,
            disk: Number(currentMetrics.disk_usage_pct) || 0,
            net: netTotalKbps,
            gpu: Number(currentMetrics.gpu_usage_pct) || 0,
          };
          const updated = [...prev, newPoint];
          return updated.length > 30 ? updated.slice(updated.length - 30) : updated;
        });
      }
    }
  }, [res, currentMetrics]);

  useEffect(() => {
    if (hasNoReadings) {
      consecutiveFailuresRef.current = 0;
      setReportedError(null);
      return;
    }

    if (isError) {
      consecutiveFailuresRef.current += 1;
      if (consecutiveFailuresRef.current >= 3) {
        setReportedError('El backend no responde tras múltiples intentos.');
      }
    }
  }, [isError, hasNoReadings, queryError]);

  return {
    metrics: currentMetrics,
    loading: isLoading || (isFetching && !currentMetrics && !hasNoReadings),
    error: reportedError,
    hasNoReadings,
    alertTriggered: Boolean(currentMetrics && res?.alert_triggered),
    activeAlerts: currentMetrics ? (res?.active_alerts ?? []) : [],
    lastUpdated,
    liveChartData,
    refetch,
  };
}

export default useMetrics;
