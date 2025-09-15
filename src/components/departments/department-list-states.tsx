'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import {
  IconAlertCircle,
  IconBuilding,
  IconPlus,
  IconRefresh,
} from '@tabler/icons-react';

type DepartmentListStatesProps = {
  loading: boolean;
  error: any;
  isEmpty: boolean;
  hasFilters: boolean;
  onRetry: () => void;
  onAddDepartment: () => void;
  onClearFilters?: () => void;
};

const DepartmentListStates = ({
  loading,
  error,
  isEmpty,
  hasFilters,
  onRetry,
  onAddDepartment,
  onClearFilters,
}: DepartmentListStatesProps) => {
  // Loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Card key={idx} className="p-6 animate-pulse">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-6 bg-gray-200 rounded w-32"></div>
                <div className="h-8 w-8 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-6 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="p-8 text-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <IconAlertCircle size={32} className="text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Không thể tải danh sách phòng ban
            </h3>
            <p className="text-gray-600 mb-4">
              Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.
            </p>
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg mb-4">
              {error.message || 'Lỗi không xác định'}
            </div>
          </div>
          <div className="flex gap-3">
            <Button onClick={onRetry} className="flex items-center gap-2">
              <IconRefresh size={16} />
              Thử lại
            </Button>
            <Button variant="outline" onClick={onAddDepartment}>
              <IconPlus size={16} />
              Thêm phòng ban
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  // Empty state
  if (isEmpty) {
    return (
      <Card className="p-8 text-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <IconBuilding size={32} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {hasFilters
                ? 'Không tìm thấy phòng ban'
                : 'Chưa có phòng ban nào'}
            </h3>
            <p className="text-gray-600 mb-4">
              {hasFilters
                ? 'Không có phòng ban nào phù hợp với bộ lọc hiện tại. Thử điều chỉnh bộ lọc hoặc tạo phòng ban mới.'
                : 'Bắt đầu bằng cách tạo phòng ban đầu tiên cho công ty của bạn.'}
            </p>
          </div>
          <div className="flex gap-3">
            {hasFilters && onClearFilters && (
              <Button variant="outline" onClick={onClearFilters}>
                Xóa bộ lọc
              </Button>
            )}
            <Button
              onClick={onAddDepartment}
              className="flex items-center gap-2"
            >
              <IconPlus size={16} />
              Thêm phòng ban
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return null;
};

export default DepartmentListStates;
