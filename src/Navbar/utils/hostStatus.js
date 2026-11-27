export const isHostOnline = (host) => {
  if (!host) return false;
  if (typeof host.is_online === 'boolean') return host.is_online;
  if (typeof host.seconds_ago === 'number') return host.seconds_ago < 30;
  if (!host.last_seen_at) return false;

  const normalized = String(host.last_seen_at).replace(' ', 'T');
  const parsed = Date.parse(normalized);
  if (Number.isNaN(parsed)) return false;

  return (Date.now() - parsed) < 30000;
};

export const formatLastSeen = (host) => {
  if (!host?.last_seen_at) return 'Sin lecturas';

  if (typeof host.seconds_ago === 'number') {
    if (host.seconds_ago < 60) return `hace ${host.seconds_ago}s`;
    if (host.seconds_ago < 3600) return `hace ${Math.floor(host.seconds_ago / 60)}m`;
    return `hace ${Math.floor(host.seconds_ago / 3600)}h`;
  }

  return host.last_seen_at;
};
