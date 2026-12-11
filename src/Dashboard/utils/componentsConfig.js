export const getComponentsConfig = (metrics, selectedHost, osDisplay) => {
  const netSent = metrics?.net_sent_kbps != null ? Number(metrics.net_sent_kbps) : null;
  const netRecv = metrics?.net_recv_kbps != null ? Number(metrics.net_recv_kbps) : null;
  const netTotalKbps =
    netSent !== null || netRecv !== null ? Number(((netSent || 0) + (netRecv || 0)).toFixed(1)) : 0;
  const linkSpeedLabel =
    metrics?.net_link_speed_mbps != null
      ? metrics.net_link_speed_mbps >= 1000
        ? `${(metrics.net_link_speed_mbps / 1000).toFixed(1)} Gbps`
        : `${metrics.net_link_speed_mbps} Mbps`
      : 'Enlace N/D';

  const gpuVramTotalGb =
    metrics?.gpu_vram_total_mb != null ? (Number(metrics.gpu_vram_total_mb) / 1024).toFixed(1) : null;

  return {
    cpu: {
      id: 'cpu',
      title: 'CPU',
      subtitle: 'Procesador Principal',
      fullName: `${osDisplay} • ${metrics?.cpu_cores_logical ?? '--'} Procesadores Lógicos`,
      color: '#EF5350',
      colorLight: '#F87171',
      bgImage: '/backgrounds/itsuki_cpu.jpg',
      gradientId: 'cpuGradient',
      unit: '%',
      currentValue: metrics ? Number(metrics.cpu_usage_pct) : 0,
      sparkKey: 'cpu'
    },
    ram: {
      id: 'ram',
      title: 'Memoria',
      subtitle: 'Memoria del Sistema',
      fullName: `${metrics?.ram_total_mb != null ? (metrics.ram_total_mb / 1024).toFixed(1) + ' GB' : '-- GB'} RAM del Sistema`,
      color: '#38BDF8',
      colorLight: '#7DD3FC',
      bgImage: '/backgrounds/miku_ram.jpg',
      gradientId: 'ramGradient',
      unit: '%',
      currentValue: metrics ? Number(metrics.ram_usage_pct) : 0,
      sparkKey: 'ram'
    },
    disk: {
      id: 'disk',
      title: 'Disco 0',
      subtitle: 'Almacenamiento Local',
      fullName: `Unidad del Sistema • ${metrics?.disk_total_gb != null ? metrics.disk_total_gb + ' GB' : '-- GB'}`,
      color: '#4ADE80',
      colorLight: '#86EFAC',
      bgImage: '/backgrounds/yotsuba_disk.jpg',
      gradientId: 'diskGradient',
      unit: '%',
      currentValue: metrics ? Number(metrics.disk_usage_pct) : 0,
      sparkKey: 'disk'
    },
    net: {
      id: 'net',
      title: metrics?.net_interface_name || 'Red',
      subtitle: 'Adaptador de Red',
      fullName: `${selectedHost?.ip_address || metrics?.ip_address || 'N/D'} • ${linkSpeedLabel}`,
      color: '#FBBF24',
      colorLight: '#FDE68A',
      bgImage: '/backgrounds/ichika_net.jpg',
      gradientId: 'netGradient',
      unit: ' Kbps',
      currentValue: netTotalKbps,
      sparkKey: 'net'
    },
    gpu: {
      id: 'gpu',
      title: 'GPU 0',
      subtitle: 'Motor Gráfico',
      fullName: metrics?.gpu_name
        ? `${metrics.gpu_name}${gpuVramTotalGb ? ` • ${gpuVramTotalGb} GB VRAM` : ''}`
        : 'Sin datos de GPU reportados',
      color: '#C084FC',
      colorLight: '#E9D5FF',
      bgImage: '/backgrounds/nino_gpu.jpg',
      gradientId: 'gpuGradient',
      unit: '%',
      currentValue: metrics?.gpu_usage_pct != null ? Number(metrics.gpu_usage_pct) : 0,
      sparkKey: 'gpu'
    }
  };
};
