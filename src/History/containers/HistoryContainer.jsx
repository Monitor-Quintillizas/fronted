import React from 'react';
import NavbarContainer from '../../Navbar/containers/NavbarContainer';
import { useHistory } from '../utils/useHistory';
import HistoryFilters from '../components/HistoryFilters';
import HistoryKpis from '../components/HistoryKpis';
import HistoryChart from '../components/HistoryChart';
import HistoryTable from '../components/HistoryTable';
import HistoryEmpty from '../components/HistoryEmpty';
import { Loader2 } from 'lucide-react';
import styles from '../styles/History.module.css';

export default function HistoryContainer() {
  const {
    selectedHost,
    setSelectedHost,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    metricFilter,
    setMetricFilter,
    historyData,
    loading,
    validationError,
    serverMessage,
    handleQuery,
    formattedChartData,
    peakCpu,
    avgRam,
    totalSamples
  } = useHistory();

  return (
    <div className={styles.page}>
      {/* Fondo con Wallpaper de Pantalla */}
      <div className={styles.wallpaper}>
        <img
          src="/backgrounds/quintuplets_master.jpg"
          alt="Wallpaper"
          className={styles.wallpaperImage}
        />
        <div className={styles.wallpaperOverlay} />
      </div>

      <div className={styles.contentLayer}>
        <NavbarContainer selectedHost={selectedHost} onSelectHost={setSelectedHost} />

        <main className={styles.main}>
          <div>
            <div className={styles.headerKicker}>
              <span>Telemetría Histórica</span>
              <span className={styles.kickerDivider}>•</span>
              <span className={styles.kickerSubtitle}>Consultas de Base de Datos</span>
            </div>
            <h1 className={styles.pageTitle}>
              Historial de Rendimiento del Equipo
            </h1>
          </div>

          <HistoryFilters
            startDate={startDate}
            onStartDateChange={setStartDate}
            endDate={endDate}
            onEndDateChange={setEndDate}
            metricFilter={metricFilter}
            onMetricFilterChange={setMetricFilter}
            onSubmit={handleQuery}
            loading={loading}
            validationError={validationError}
          />

          {loading ? (
            <div className={styles.loadingBox}>
              <Loader2 className={styles.loadingSpinner} />
              <p className={styles.loadingText}>Consultando base de datos...</p>
            </div>
          ) : historyData.length === 0 ? (
            <HistoryEmpty serverMessage={serverMessage} />
          ) : (
            <>
              <HistoryKpis
                peakCpu={peakCpu}
                avgRam={avgRam}
                totalSamples={totalSamples}
              />
              <HistoryChart
                formattedChartData={formattedChartData}
                metricFilter={metricFilter}
                hostname={selectedHost.hostname}
              />
              <HistoryTable historyData={historyData} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

