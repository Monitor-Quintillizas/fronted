export const getSpecsForTab = (activeTab, metrics, selectedHost, uptimeFormatted) => {
  if (activeTab === 'cpu') {
    return [
      { label: 'Utilización', value: metrics?.cpu_usage_pct != null ? `${metrics.cpu_usage_pct}%` : 'N/D' },
      { label: 'Velocidad Actual', value: metrics?.cpu_freq_ghz != null ? `${Number(metrics.cpu_freq_ghz).toFixed(2)} GHz` : 'N/D' },
      { label: 'Núcleos Físicos', value: metrics?.cpu_cores_physical != null ? `${metrics.cpu_cores_physical}` : 'N/D' },
      { label: 'Procesadores Lógicos', value: metrics?.cpu_cores_logical != null ? `${metrics.cpu_cores_logical}` : 'N/D' },
      { label: 'Procesos', value: metrics?.process_count != null ? `${metrics.process_count}` : 'N/D' },
      { label: 'Subprocesos', value: metrics?.thread_count != null ? Number(metrics.thread_count).toLocaleString('es-MX') : 'N/D' },
      { label: 'Sistema Operativo', value: metrics?.os_name || selectedHost?.operating_system || 'N/D', color: 'text-emerald-400' },
      { label: 'Tiempo Activo', value: uptimeFormatted || 'N/D' }
    ];
  }

  if (activeTab === 'ram') {
    const committedGb = metrics?.ram_committed_mb != null ? (Number(metrics.ram_committed_mb) / 1024).toFixed(1) : null;
    const commitLimitGb = metrics?.ram_commit_limit_mb != null ? (Number(metrics.ram_commit_limit_mb) / 1024).toFixed(1) : null;
    return [
      { label: 'En Uso', value: metrics?.ram_used_mb != null ? `${(metrics.ram_used_mb / 1024).toFixed(1)} GB` : 'N/D' },
      { label: 'Disponible', value: metrics?.ram_free_mb != null ? `${(metrics.ram_free_mb / 1024).toFixed(1)} GB` : 'N/D' },
      { label: 'Capacidad Total', value: metrics?.ram_total_mb != null ? `${(metrics.ram_total_mb / 1024).toFixed(1)} GB` : 'N/D' },
      { label: 'Uso (%)', value: metrics?.ram_usage_pct != null ? `${metrics.ram_usage_pct}%` : 'N/D' },
      { label: 'Confirmada', value: committedGb !== null ? `${committedGb} / ${commitLimitGb ?? '--'} GB` : 'N/D' },
      { label: 'En Caché', value: metrics?.ram_cached_mb != null ? `${(metrics.ram_cached_mb / 1024).toFixed(1)} GB` : 'N/D' }
    ];
  }

  if (activeTab === 'disk') {
    return [
      { label: 'Espacio Usado', value: metrics?.disk_used_gb != null ? `${metrics.disk_used_gb} GB` : 'N/D' },
      { label: 'Espacio Libre', value: metrics?.disk_free_gb != null ? `${metrics.disk_free_gb} GB` : 'N/D' },
      { label: 'Capacidad Total', value: metrics?.disk_total_gb != null ? `${metrics.disk_total_gb} GB` : 'N/D' },
      { label: 'Uso (%)', value: metrics?.disk_usage_pct != null ? `${metrics.disk_usage_pct}%` : 'N/D', color: 'text-emerald-400' },
      { label: 'Lectura', value: metrics?.disk_read_kbps != null ? `${metrics.disk_read_kbps} KB/s` : 'N/D' },
      { label: 'Escritura', value: metrics?.disk_write_kbps != null ? `${metrics.disk_write_kbps} KB/s` : 'N/D' }
    ];
  }

  if (activeTab === 'net') {
    const linkSpeed =
      metrics?.net_link_speed_mbps != null
        ? metrics.net_link_speed_mbps >= 1000
          ? `${(metrics.net_link_speed_mbps / 1000).toFixed(1)} Gbps`
          : `${metrics.net_link_speed_mbps} Mbps`
        : 'N/D';
    return [
      { label: 'Dirección IPv4', value: selectedHost?.ip_address || metrics?.ip_address || 'N/D' },
      { label: 'Adaptador', value: metrics?.net_interface_name || 'N/D' },
      { label: 'Envío (Subida)', value: metrics?.net_sent_kbps != null ? `${metrics.net_sent_kbps} Kbps` : 'N/D', color: 'text-amber-400' },
      { label: 'Recepción (Bajada)', value: metrics?.net_recv_kbps != null ? `${metrics.net_recv_kbps} Kbps` : 'N/D', color: 'text-amber-400' },
      { label: 'Velocidad de Enlace', value: linkSpeed }
    ];
  }

  if (activeTab === 'gpu') {
    const vramUsedGb = metrics?.gpu_vram_used_mb != null ? (Number(metrics.gpu_vram_used_mb) / 1024).toFixed(1) : null;
    const vramTotalGb = metrics?.gpu_vram_total_mb != null ? (Number(metrics.gpu_vram_total_mb) / 1024).toFixed(1) : null;
    return [
      { label: 'Adaptador GPU', value: metrics?.gpu_name || 'Sin lecturas' },
      { label: 'Uso 3D', value: metrics?.gpu_usage_pct != null ? `${metrics.gpu_usage_pct}%` : 'N/D', color: 'text-purple-400' },
      {
        label: 'Memoria de GPU (VRAM)',
        value: vramTotalGb !== null ? `${vramUsedGb ?? '0.0'} / ${vramTotalGb} GB` : 'N/D'
      },
      { label: 'Temperatura', value: metrics?.gpu_temp_c != null ? `${metrics.gpu_temp_c} °C` : 'N/D' },
      { label: 'Versión del Driver', value: metrics?.gpu_driver_version || 'N/D' }
    ];
  }

  return [];
};
