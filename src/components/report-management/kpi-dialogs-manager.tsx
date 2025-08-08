'use client';

import type { KpiHistoryItem, TransformedKpiData } from '@/types/kpi';
import { useState } from 'react';
import CreateKpiDialog from './create-kpi-dialog';
import { KpiDetailDialog } from './kpi-detail-dialog';

type KpiDialogsManagerProps = {
  // Detail dialog props
  detailOpen: boolean;
  onDetailOpenChange: (open: boolean) => void;
  kpi: TransformedKpiData | null;
  historyData?: KpiHistoryItem[];

  // Callback khi update thành công
  onUpdateSuccess?: () => void;
  // Callback khi delete thành công
  onDeleteSuccess?: () => void;
};

export function KpiDialogsManager({
  detailOpen,
  onDetailOpenChange,
  kpi,
  historyData,
  onUpdateSuccess,
  onDeleteSuccess,
}: KpiDialogsManagerProps) {
  const [editOpen, setEditOpen] = useState(false);

  const handleEdit = (_kpiData: TransformedKpiData) => {
    // Đóng detail dialog
    onDetailOpenChange(false);
    // Mở edit dialog
    setEditOpen(true);
  };

  const handleEditSuccess = () => {
    // Đóng edit dialog
    setEditOpen(false);
    // Gọi callback để refresh data
    onUpdateSuccess?.();
  };

  const handleEditCancel = () => {
    setEditOpen(false);
    // Có thể mở lại detail dialog nếu muốn
    // onDetailOpenChange(true);
  };

  const handleDelete = () => {
    // Call the delete success callback
    onDeleteSuccess?.();
  };

  return (
    <>
      {/* KPI Detail Dialog với nút Edit */}
      <KpiDetailDialog
        open={detailOpen}
        onOpenChange={onDetailOpenChange}
        kpi={kpi}
        historyData={historyData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* KPI Edit Dialog */}
      <CreateKpiDialog
        open={editOpen}
        onOpenChange={(open) => {
          if (!open) {
            handleEditCancel();
          }
        }}
        mode="edit"
        kpi={kpi?.rawData}
        onSuccess={handleEditSuccess}
      />
    </>
  );
}
