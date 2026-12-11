import React from 'react';
import NavbarContainer from '../../Navbar/containers/NavbarContainer';
import { useDashboard } from '../utils/useDashboard';
import WallpaperBackground from '../components/WallpaperBackground';
import AlertBanner from '../components/AlertBanner';
import DashboardHeader from '../components/DashboardHeader';
import ComponentList from '../components/ComponentList';
import ComponentDetail from '../components/ComponentDetail';
import CardsView from '../components/CardsView';
import HostStatusEmptyState from '../components/HostStatusEmptyState';
import styles from '../styles/Dashboard.module.css';

export default function DashboardContainer() {
  const {
    selectedHost,
    activeTab,
    viewMode,
    dismissAlert,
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
  } = useDashboard();

  const showLiveDashboard = hasMetrics && isOnline && !error;

  return (
    <div className={styles.page}>
      <WallpaperBackground bgImage={currentTheme.bgImage} />

      <div className={styles.contentLayer}>
        <NavbarContainer
          selectedHost={{
            ...selectedHost,
            hostname: hostnameDisplay
          }}
          onSelectHost={handleSelectHost}
          syncTime={lastUpdated}
        />

        <main className={styles.main}>
          {showLiveDashboard && (
            <AlertBanner
              alertTriggered={alertTriggered}
              dismissAlert={dismissAlert}
              activeAlerts={activeAlerts}
              hostnameDisplay={hostnameDisplay}
              onDismiss={handleDismissAlert}
            />
          )}

          <DashboardHeader
            hostnameDisplay={hostnameDisplay}
            selectedHost={selectedHost}
            osDisplay={osDisplay}
            uptimeFormatted={uptimeFormatted}
            viewMode={viewMode}
            onViewModeChange={handleViewModeChange}
            onRefetch={refetch}
            loading={loading}
            isOnline={isOnline}
            hasMetrics={hasMetrics}
          />

          {!showLiveDashboard ? (
            <HostStatusEmptyState
              selectedHost={selectedHost}
              hasNoReadings={hasNoReadings}
              isOnline={isOnline}
              error={error}
              loading={loading}
              onRefetch={refetch}
            />
          ) : viewMode === 'taskmgr' ? (
            <div className={styles.taskMgrGrid}>
              <ComponentList
                componentsConfig={componentsConfig}
                activeTab={activeTab}
                onSelectTab={handleTabChange}
                metrics={metrics}
                liveChartData={liveChartData}
              />
              <ComponentDetail
                currentTheme={currentTheme}
                liveChartData={liveChartData}
                activeTab={activeTab}
                metrics={metrics}
                selectedHost={selectedHost}
                uptimeFormatted={uptimeFormatted}
              />
            </div>
          ) : (
            <CardsView metrics={metrics} />
          )}
        </main>
      </div>
    </div>
  );
}
