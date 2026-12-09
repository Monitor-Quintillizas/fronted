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
      color: '#EF5350', // Red
      colorLight: '#F87171',
      bgImage: '/backgrounds/itsuki_cpu.jpg',
      borderColor: 'border-red-500/50',
      activeBorder: 'border-red-500',
      activeShadow: 'shadow-red-500/20',
      ringColor: 'ring-red-500/40',
      badgeBg: 'bg-red-500/10 text-red-400 border-red-500/30',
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
      color: '#38BDF8', // Blue / Cyan
      colorLight: '#7DD3FC',
      bgImage: '/backgrounds/miku_ram.jpg',
      borderColor: 'border-sky-500/50',
      activeBorder: 'border-sky-500',
      activeShadow: 'shadow-sky-500/20',
      ringColor: 'ring-sky-500/40',
      badgeBg: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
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
      color: '#4ADE80', // Green
      colorLight: '#86EFAC',
      bgImage: '/backgrounds/yotsuba_disk.jpg',
      borderColor: 'border-emerald-500/50',
      activeBorder: 'border-emerald-500',
      activeShadow: 'shadow-emerald-500/20',
      ringColor: 'ring-emerald-500/40',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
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
      color: '#FBBF24', // Amber / Yellow
      colorLight: '#FDE68A',
      bgImage: '/backgrounds/ichika_net.jpg',
      borderColor: 'border-amber-500/50',
      activeBorder: 'border-amber-500',
      activeShadow: 'shadow-amber-500/20',
      ringColor: 'ring-amber-500/40',
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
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
      color: '#C084FC', // Purple
      colorLight: '#E9D5FF',
      bgImage: '/backgrounds/nino_gpu.jpg',
      borderColor: 'border-purple-500/50',
      activeBorder: 'border-purple-500',
      activeShadow: 'shadow-purple-500/20',
      ringColor: 'ring-purple-500/40',
      badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      gradientId: 'gpuGradient',
      unit: '%',
      currentValue: metrics?.gpu_usage_pct != null ? Number(metrics.gpu_usage_pct) : 0,
      sparkKey: 'gpu'
    }
  };
};
