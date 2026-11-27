import React from 'react';
import { WifiOff, DatabaseZap, RefreshCw, AlertCircle } from 'lucide-react';
import { formatLastSeen } from '../../Navbar/utils/hostStatus';

export default function HostStatusEmptyState({
  selectedHost,
  hasNoReadings,
  isOnline,
  error,
  loading,
  onRefetch
}) {
  if (loading) {
    return (
      <div className="bg-slate-900/85 backdrop-blur-md border border-slate-800 rounded-none p-12 text-center shadow-xl">
        <RefreshCw className="w-8 h-8 text-sky-400 animate-spin mx-auto mb-3" />
        <h2 className="text-base font-bold text-white">Consultando telemetría del equipo...</h2>
        <p className="text-xs text-slate-400 font-mono mt-1">
          {selectedHost?.hostname || 'Equipo seleccionado'}
        </p>
      </div>
    );
  }

  let Icon = WifiOff;
  let badgeText = 'Desconectado';
  let badgeClass = 'bg-rose-500/15 text-rose-400 border-rose-500/30';
  let iconClass = 'bg-rose-500/10 border-rose-500/30 text-rose-400';
  let title = 'Equipo desconectado';
  let description = `El equipo ${selectedHost?.hostname || ''} no ha enviado lecturas en los últimos 30 segundos (${formatLastSeen(selectedHost)}). Inicia o reinicia el agente en ese equipo para reanudar el monitoreo en vivo.`;

  if (error) {
    Icon = AlertCircle;
    badgeText = 'Error de conexión';
    badgeClass = 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    iconClass = 'bg-amber-500/10 border-amber-500/30 text-amber-400';
    title = 'No se pudo consultar el backend';
    description = error;
  } else if (hasNoReadings || isOnline === false) {
    if (hasNoReadings) {
      Icon = DatabaseZap;
      badgeText = 'Sin lecturas';
      badgeClass = 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      iconClass = 'bg-amber-500/10 border-amber-500/30 text-amber-400';
      title = 'Este equipo aún no tiene lecturas registradas';
      description = `El equipo ${selectedHost?.hostname || ''} todavía no ha enviado métricas al backend. Ejecuta el agente python/monitor.py en esa computadora para comenzar a recibir datos.`;
    }
  }

  return (
    <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-none p-10 text-center shadow-2xl space-y-4">
      <div className={`w-12 h-12 rounded-none border flex items-center justify-center mx-auto ${iconClass}`}>
        <Icon className="w-6 h-6" />
      </div>

      <div className="space-y-1.5 max-w-xl mx-auto">
        <span className={`inline-block text-[10px] uppercase font-mono font-bold px-2 py-0.5 border rounded-none ${badgeClass}`}>
          {badgeText}
        </span>
        <h2 className="text-lg font-bold text-white tracking-tight">{title}</h2>
        <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onRefetch}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-none text-xs font-semibold transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Comprobar nuevamente</span>
        </button>
      </div>
    </div>
  );
}
