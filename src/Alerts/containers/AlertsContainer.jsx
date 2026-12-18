import React from 'react';
import NavbarContainer from '../../Navbar/containers/NavbarContainer';
import { useAlerts } from '../utils/useAlerts';
import StatusMessage from '../components/StatusMessage';
import ThresholdTable from '../components/ThresholdTable';
import ThresholdModal from '../components/ThresholdModal';
import DeleteThresholdModal from '../components/DeleteThresholdModal';
import { Plus } from 'lucide-react';
import styles from '../styles/Alerts.module.css';

export default function AlertsContainer() {
  const {
    selectedHost,
    setSelectedHost,
    thresholds,
    loading,
    actionLoading,
    statusMessage,
    isModalOpen,
    editingRule,
    deletingRuleId,
    setDeletingRuleId,
    formMetric,
    setFormMetric,
    formOperator,
    setFormOperator,
    formValue,
    setFormValue,
    formActive,
    setFormActive,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseModal,
    handleCloseDeleteModal,
    handleSave,
    handleDelete
  } = useAlerts();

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
        {/* Top Navigation */}
        <NavbarContainer selectedHost={selectedHost} onSelectHost={setSelectedHost} />

        <main className={styles.main}>
          {/* Header Ribbon & Action */}
          <div className={styles.headerRibbon}>
            <div>
              <div className={styles.headerKicker}>
                <span>Gestión de Reglas</span>
                <span className={styles.kickerDivider}>•</span>
                <span className={styles.kickerSubtitle}>Servicios Backend PHP</span>
              </div>
              <h1 className={styles.pageTitle}>
                Configuración de Umbrales de Alerta
              </h1>
            </div>

            <button
              type="button"
              onClick={handleOpenCreate}
              className={styles.createButton}
            >
              <Plus className={styles.createButtonIcon} />
              <span>Crear Regla de Umbral</span>
            </button>
          </div>

          {/* Mensaje de Estado / Feedback */}
          <StatusMessage statusMessage={statusMessage} />

          {/* Tabla de Umbrales */}
          <ThresholdTable
            thresholds={thresholds}
            loading={loading}
            selectedHost={selectedHost}
            onOpenCreate={handleOpenCreate}
            onOpenEdit={handleOpenEdit}
            onDeleteClick={setDeletingRuleId}
          />
        </main>
      </div>

      {/* Modal: Crear / Editar Umbral */}
      <ThresholdModal
        isOpen={isModalOpen}
        editingRule={editingRule}
        selectedHost={selectedHost}
        formMetric={formMetric}
        formOperator={formOperator}
        formValue={formValue}
        formActive={formActive}
        actionLoading={actionLoading}
        onMetricChange={setFormMetric}
        onOperatorChange={setFormOperator}
        onValueChange={setFormValue}
        onActiveChange={setFormActive}
        onClose={handleCloseModal}
        onSubmit={handleSave}
      />

      {/* Modal: Confirmación antes de eliminar */}
      <DeleteThresholdModal
        deletingRuleId={deletingRuleId}
        actionLoading={actionLoading}
        onCancel={handleCloseDeleteModal}
        onConfirm={handleDelete}
      />
    </div>
  );
}
