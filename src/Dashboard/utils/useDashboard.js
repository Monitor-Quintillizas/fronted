import { useState, useEffect } from 'react';
import { useGetHostsQuery } from '../../services/metricsApi';
import { isHostOnline } from '../../Navbar/utils/hostStatus';
import { useMetrics } from './useMetrics';
import { getComponentsConfig } from './componentsConfig';
import { formatUptime } from './formatUptime';

export const DEFAULT_HOST = {
  host_id: 1,
  hostname: 'Equipo Principal',
  ip_address: '127.0.0.1',
  operating_system: 'Cargando...'
};

export const useDashboard = () => {
  const { data: hosts = [], isLoading: hostsLoading, refetch: refetchHosts } = useGetHostsQuery(undefined, {
    pollingInterval: 5000
  });

  const [selectedHostId, setSelectedHostId] = useState(null);
  const [activeTab, setActiveTab] = useState('cpu');
  const [viewMode, setViewMode] = useState('taskmgr');
  const [dismissAlert, setDismissAlert] = useState(false);

  const selectedHost =
    (selectedHostId !== null && hosts.find((h) => h.host_id === selectedHostId)) ||
    hosts.find((h) => isHostOnline(h)) ||
    hosts[0] ||
    DEFAULT_HOST;

  const activeHostId = hosts.length > 0 ? selectedHost.host_id : null;

  const {
    metrics,
    loading: metricsLoading,
    error,
    hasNoReadings,
    alertTriggered,
    activeAlerts,
    lastUpdated,
    liveChartData,
    refetch
  } = useMetrics(activeHostId, 2500);

  const loading = hostsLoading || metricsLoading;
  const hasMetrics = Boolean(metrics) && !hasNoReadings;
  const isOnline =
    hasMetrics &&
    (typeof metrics.is_online === 'boolean'
      ? metrics.is_online
      : isHostOnline(selectedHost));

  useEffect(() => {
    if (
      metrics &&
      typeof metrics.is_online === 'boolean' &&
      selectedHost?.host_id === metrics.host_id &&
      typeof selectedHost?.is_online === 'boolean' &&
      metrics.is_online !== selectedHost.is_online
    ) {
      refetchHosts();
    }
  }, [metrics, selectedHost, refetchHosts]);

  const hostnameDisplay = metrics?.hostname || selectedHost.hostname;
  const osDisplay = metrics?.os_name || selectedHost.operating_system || 'SO desconocido';
  const componentsConfig = getComponentsConfig(metrics, selectedHost, osDisplay);
  const currentTheme = componentsConfig[activeTab] || componentsConfig.cpu;
  const uptimeFormatted = formatUptime(metrics?.uptime_seconds);

  const handleSelectHost = (host) => {
    if (host?.host_id) {
      setSelectedHostId(host.host_id);
    }
    setDismissAlert(false);
  };

  const handleDismissAlert = () => {
    setDismissAlert(true);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  return {
    selectedHost,
    activeTab,
    setActiveTab,
    viewMode,
    setViewMode,
    dismissAlert,
    setDismissAlert,
    metrics,
    loading,
    error,
    hasNoReadings,
    hasMetrics,
    isOnline,
    alertTriggered,
    activeAlerts,
    lastUpdated,
    liveChartData,
    refetch,
    hostnameDisplay,
    osDisplay,
    componentsConfig,
    currentTheme,
    uptimeFormatted,
    handleSelectHost,
    handleDismissAlert,
    handleTabChange,
    handleViewModeChange
  };
};

export default useDashboard;
