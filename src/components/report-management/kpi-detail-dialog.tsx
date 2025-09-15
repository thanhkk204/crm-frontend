/* eslint-disable style/indent-binary-ops */
/* eslint-disable style/indent */

'use client';

import type { KpiHistoryItem, TransformedKpiData } from '@/types/kpi';
import {
  Calendar,
  Clock,
  Edit3,
  FileText,
  History,
  RefreshCw,
  Settings,
  Target,
  Trash2,
  TrendingUp,
  User,
} from 'lucide-react';
import { useCallback } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Progress } from '@/components/shadcn-ui/progress';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useDeleteKpiMutation } from '@/generated/graphql';
import { transformKpiHistories } from '@/utils/kpi-data-transformers';
import {
  getKpiPriorityLabel,
  getKpiStatusLabel,
  getKpiTypeLabel,
} from '@/utils/kpi-enum-mappings';

type KpiDetailDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kpi: TransformedKpiData | null;
  historyData?: KpiHistoryItem[];
  onEdit?: (kpi: TransformedKpiData) => void;
  onDelete?: () => void;
};

export function KpiDetailDialog({
  open,
  onOpenChange,
  kpi,
  historyData,
  onEdit,
  onDelete,
}: KpiDetailDialogProps) {
  const [deleteKpi] = useDeleteKpiMutation();
  const { showConfirmModal } = useConfirmModal();

  const handleDelete = useCallback(() => {
    if (!kpi?.rawData?.id) {
      toast.error('Không thể xóa KPI: Thiếu thông tin ID');
      return;
    }

    showConfirmModal({
      title: 'Xác nhận xóa KPI',
      body: `Bạn có chắc chắn muốn xóa KPI "${kpi.title}"? Hành động này không thể hoàn tác.`,
      onSubmit(stopFetching) {
        deleteKpi({
          variables: {
            deleteKpiId: kpi.rawData!.id,
          },
          onCompleted: () => {
            toast.success('Xóa KPI thành công');
            stopFetching();
            onOpenChange(false);
            onDelete?.();
          },
          onError: (error) => {
            toast.error(`Lỗi khi xóa KPI: ${error.message}`);
            stopFetching();
          },
        });
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    deleteKpi,
    showConfirmModal,
    kpi?.title,
    kpi?.rawData?.id,
    onOpenChange,
    onDelete,
  ]);

  if (!kpi) {
    return null;
  }

  // Use provided history data or transform from rawData.histories or fallback to empty array
  const kpiHistory
    = historyData
    || (kpi.rawData?.histories?.edges
      ? transformKpiHistories(
        kpi.rawData.histories.edges
          .map(edge => edge?.node)
          .filter((node): node is NonNullable<typeof node> =>
            Boolean(node),
          ) as any[],
      )
      : []);

  const renderTrendIcon = (trendIcon: 'up' | 'neutral' | 'down') => {
    switch (trendIcon) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down':
        return <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-blue-600" />
            <span>Chi tiết KPI</span>
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Header Section */}
            <div className="border-b pb-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    {kpi.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    {kpi.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {renderTrendIcon(kpi.trendIcon)}
                  <span className="text-sm font-medium text-slate-700">
                    {kpi.progress}
                    %
                  </span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className={kpi.categoryBg}>
                  {kpi.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={`${kpi.status === 'ACTIVE'
                    ? 'bg-green-100 text-green-800'
                    : kpi.status === 'COMPLETED'
                      ? 'bg-blue-100 text-blue-800'
                      : kpi.status === 'CANCELLED'
                        ? 'bg-red-100 text-red-800'
                        : kpi.status === 'OVERDUE'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-gray-100 text-gray-800'
                    }`}
                >
                  {getKpiStatusLabel(kpi.status)}
                </Badge>
                <Badge
                  variant="outline"
                  className={`${kpi.priority === 'HIGH'
                    ? 'bg-red-100 text-red-800'
                    : kpi.priority === 'MEDIUM'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-blue-100 text-blue-800'
                    }`}
                >
                  Ưu tiên:
                  {' '}
                  {getKpiPriorityLabel(kpi.priority)}
                </Badge>
              </div>
            </div>

            {/* Progress Section */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <h3 className="font-semibold text-slate-900">
                    Tiến độ thực hiện
                  </h3>
                </div>
                <div className="space-y-3">
                  <Progress value={kpi.progress} className="h-3" />
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-xs text-blue-600 font-medium">
                        Hiện tại
                      </p>
                      <p className="text-lg font-bold text-blue-900">
                        {kpi.current}
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-xs text-green-600 font-medium">
                        Mục tiêu
                      </p>
                      <p className="text-lg font-bold text-green-900">
                        {kpi.target}
                      </p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-xs text-purple-600 font-medium">
                        Đơn vị
                      </p>
                      <p className="text-lg font-semibold text-purple-900">
                        {kpi.unit || 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <p className="text-xs text-orange-600 font-medium">
                        Loại KPI
                      </p>
                      <p className="text-lg font-semibold text-orange-900">
                        {getKpiTypeLabel(kpi.type) || 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-lg">
                      <p className="text-xs text-indigo-600 font-medium">
                        Danh mục
                      </p>
                      <p className="text-lg font-semibold text-indigo-900">
                        {kpi.category || 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Time Information */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Calendar className="h-4 w-4 text-purple-600" />
                  <h3 className="font-semibold text-slate-900">
                    Thông tin thời gian
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-blue-600 font-medium">
                        Ngày bắt đầu
                      </p>
                      <p className="text-sm font-semibold text-blue-800">
                        {kpi.startDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Clock className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-xs text-green-600 font-medium">
                        Ngày kết thúc
                      </p>
                      <p className="text-sm font-semibold text-green-800">
                        {kpi.endDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                    <Clock className="h-5 w-5 text-orange-600" />
                    <div>
                      <p className="text-xs text-orange-600 font-medium">
                        Cập nhật lần cuối
                      </p>
                      <p className="text-sm font-semibold text-orange-800">
                        {kpi.lastUpdated}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* People Information */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <User className="h-4 w-4 text-green-600" />
                  <h3 className="font-semibold text-slate-900">
                    Thông tin người dùng
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-green-800">
                        {kpi.responsible
                          .split(' ')
                          .map(n => n[0])
                          .join('')
                          .toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-green-600 font-medium">
                        Người phụ trách
                      </p>
                      <p className="text-sm font-semibold text-green-800">
                        {kpi.responsible}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                    <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-purple-800">
                        {kpi.rawData?.createdBy
                          ? `${kpi.rawData.createdBy.name.lastName?.[0] || ''}${kpi.rawData.createdBy.name.firstName?.[0] || ''}`
                          : 'N/A'}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-purple-600 font-medium">
                        Người tạo
                      </p>
                      <p className="text-sm font-semibold text-purple-800">
                        {kpi.rawData?.createdBy
                          ? `${kpi.rawData.createdBy.name.lastName || ''} ${kpi.rawData.createdBy.name.firstName || ''}`.trim()
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Update History Section */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <History className="h-4 w-4 text-indigo-600" />
                    <h3 className="font-semibold text-slate-900">
                      Lịch sử cập nhật
                    </h3>
                  </div>
                  <div className="flex items-center space-x-4 text-xs">
                    <span className="text-gray-500">
                      Tổng cộng:
                      {' '}
                      <span className="font-semibold text-gray-700">
                        {kpiHistory.length}
                      </span>
                      {' '}
                      thay đổi
                    </span>
                    <span className="text-gray-500">
                      Thủ công:
                      {' '}
                      <span className="font-semibold text-green-600">
                        {
                          kpiHistory.filter(item => !item.autoGenerated)
                            .length
                        }
                      </span>
                    </span>
                    <span className="text-gray-500">
                      Tự động:
                      {' '}
                      <span className="font-semibold text-blue-600">
                        {kpiHistory.filter(item => item.autoGenerated).length}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Summary stats */}
                {kpiHistory.length > 0 && (
                  <div className="bg-indigo-50 rounded-lg p-3 mb-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-xs text-indigo-600 font-medium">
                          Lần cập nhật gần nhất
                        </p>
                        <p className="text-sm font-semibold text-indigo-800">
                          {kpiHistory[0]?.date}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-indigo-600 font-medium">
                          Người cập nhật cuối
                        </p>
                        <p className="text-sm font-semibold text-indigo-800">
                          {kpiHistory[0]?.changedBy}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-indigo-600 font-medium">
                          Trung bình/tháng
                        </p>
                        <p className="text-sm font-semibold text-indigo-800">
                          {Math.ceil(kpiHistory.length / 3)}
                          {' '}
                          lần
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-indigo-600 font-medium">
                          Loại thay đổi phổ biến
                        </p>
                        <p className="text-sm font-semibold text-indigo-800">
                          {kpiHistory.filter(item => !item.autoGenerated)
                            .length
                            > kpiHistory.filter(item => item.autoGenerated).length
                            ? 'Thủ công'
                            : 'Tự động'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* History timeline */}
                <div className="max-h-96 overflow-y-auto space-y-3">
                  {kpiHistory.length > 0 ? (
                    kpiHistory.map((historyItem, index) => (
                      <div key={historyItem.id} className="relative pl-6 pb-4">
                        {/* Timeline line */}
                        {index !== kpiHistory.length - 1 && (
                          <div className="absolute left-2 top-6 h-full w-0.5 bg-gray-200"></div>
                        )}

                        {/* Timeline dot */}
                        <div
                          className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 ${historyItem.autoGenerated
                            ? 'bg-blue-100 border-blue-300'
                            : 'bg-green-100 border-green-300'
                            }`}
                        >
                          <div
                            className={`absolute inset-1 rounded-full ${historyItem.autoGenerated
                              ? 'bg-blue-400'
                              : 'bg-green-400'
                              }`}
                          >
                          </div>
                        </div>

                        {/* History item content */}
                        <div className="bg-gray-50 rounded-lg p-3 ml-2">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                {historyItem.autoGenerated ? (
                                  <RefreshCw className="h-3 w-3 text-blue-600" />
                                ) : (
                                  <Edit3 className="h-3 w-3 text-green-600" />
                                )}
                                <span className="text-sm font-medium text-slate-900">
                                  {historyItem.action}
                                </span>
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${historyItem.autoGenerated
                                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                                    : 'bg-green-50 text-green-700 border-green-200'
                                    }`}
                                >
                                  {historyItem.autoGenerated
                                    ? 'Tự động'
                                    : 'Thủ công'}
                                </Badge>
                              </div>
                              <div className="text-xs text-gray-600 space-y-1">
                                {historyItem.oldValue && (
                                  <p>
                                    <span className="font-medium">Từ:</span>
                                    <span className="bg-red-100 text-red-800 px-1 rounded ml-1">
                                      {historyItem.oldValue}
                                    </span>
                                    {historyItem.newValue && (
                                      <>
                                        <span className="mx-1">→</span>
                                        <span className="bg-green-100 text-green-800 px-1 rounded">
                                          {historyItem.newValue}
                                        </span>
                                      </>
                                    )}
                                  </p>
                                )}
                                {!historyItem.oldValue
                                  && historyItem.newValue && (
                                    <p>
                                      <span className="font-medium">
                                        Giá trị:
                                      </span>
                                      <span className="bg-blue-100 text-blue-800 px-1 rounded ml-1">
                                        {historyItem.newValue}
                                      </span>
                                    </p>
                                  )}
                                <p>
                                  <span className="font-medium">Lý do:</span>
                                  {' '}
                                  {historyItem.changeReason}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-500 font-medium">
                                {historyItem.date}
                              </p>
                              <p className="text-xs text-gray-600">
                                bởi
                                {' '}
                                <span className="font-medium">
                                  {historyItem.changedBy}
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                        <History className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 text-sm">
                        Chưa có lịch sử thay đổi nào
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        Lịch sử sẽ được ghi lại khi KPI này có các thay đổi
                      </p>
                    </div>
                  )}
                </div>

                {/* Show more button */}
                {kpiHistory.length > 0 && (
                  <div className="text-center pt-4 border-t">
                    <Button className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline transition-colors">
                      <Button className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline transition-colors">
                        Xem tất cả lịch sử (
                        {kpiHistory.length}
                        {' '}
                        thay đổi) →
                      </Button>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Additional Information */}
            {(kpi.notes || kpi.rawData?.autoUpdate !== null) && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Settings className="h-4 w-4 text-gray-600" />
                    <h3 className="font-semibold text-slate-900">
                      Thông tin bổ sung
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {kpi.notes && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <FileText className="h-4 w-4 text-gray-600" />
                          <p className="text-sm text-gray-600 font-medium">
                            Ghi chú
                          </p>
                        </div>
                        <p className="text-sm text-gray-800 leading-relaxed">
                          {kpi.notes}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      {kpi.rawData?.autoUpdate !== null
                        && kpi.rawData?.autoUpdate !== undefined && (
                          <div className="flex items-center space-x-2">
                            <Settings className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600">
                              Tự động cập nhật:
                            </span>
                            <Badge
                              variant="outline"
                              className={
                                kpi.rawData?.autoUpdate
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }
                            >
                              {kpi.rawData?.autoUpdate ? 'Có' : 'Không'}
                            </Badge>
                          </div>
                        )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </DialogBody>

        <DialogFooter className="border-t pt-4">
          <div className="flex justify-end gap-3">
            {onEdit && (
              <Button
                onClick={() => onEdit(kpi)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Chỉnh sửa
              </Button>
            )}
            {onDelete && kpi.rawData?.id && (
              <Button variant="destructive" onClick={handleDelete}>
                <Trash2 className="h-4 w-4 mr-2" />
                Xóa
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Đóng
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
