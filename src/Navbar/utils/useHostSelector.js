import { useState, useEffect, useMemo } from 'react';
import { useGetHostsQuery } from '../../services/metricsApi';
import { isHostOnline } from './hostStatus';

export const useHostSelector = ({ selectedHost, onSelectHost }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: serverHosts } = useGetHostsQuery(undefined, {
    pollingInterval: 5000
  });

  const hosts = useMemo(() => serverHosts ?? [], [serverHosts]);

  useEffect(() => {
    if (!selectedHost && hosts.length > 0 && onSelectHost) {
      const preferred = hosts.find((h) => isHostOnline(h)) || hosts[0];
      onSelectHost(preferred);
    }
  }, [selectedHost, hosts, onSelectHost]);

  const matchedCurrent = selectedHost
    ? hosts.find((h) => h.host_id === selectedHost.host_id)
    : null;
  const current = matchedCurrent || selectedHost || hosts[0] || null;

  const toggleOpen = () => setIsOpen((prev) => !prev);
  const closeDropdown = () => setIsOpen(false);

  const handleSelectHost = (host) => {
    if (onSelectHost) onSelectHost(host);
    setIsOpen(false);
  };

  return {
    isOpen,
    hosts,
    current,
    toggleOpen,
    closeDropdown,
    handleSelectHost
  };
};
