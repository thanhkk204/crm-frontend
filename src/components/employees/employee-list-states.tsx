'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { IconRefresh, IconUserPlus, IconUsers } from '@tabler/icons-react';

type EmployeeListStatesProps = {
  loading?: boolean;
  error?: Error | null;
  isEmpty?: boolean;
  onRetry?: () => void;
  onAddEmployee?: () => void;
};

const EmployeeListStates = ({
  loading = false,
  error = null,
  isEmpty = false,
  onRetry,
  onAddEmployee,
}: EmployeeListStatesProps) => {
  // Loading state
  if (loading) {
    return (
      <Card className="p-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <div className="text-center">
            <h3 className="text-lg font-medium text-gray-900">Đang tải dữ liệu</h3>
            <p className="text-sm text-gray-500 mt-1">Vui lòng chờ trong giây lát...</p>
          </div>
        </div>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="p-8 border-red-200 bg-red-50">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <IconRefresh className="w-6 h-6 text-red-600" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-medium text-red-900">Có lỗi xảy ra</h3>
            <p className="text-sm text-red-600 mt-1">
              {error.message || 'Không thể tải danh sách nhân viên'}
            </p>
          </div>
          {onRetry && (
            <Button onClick={onRetry} variant="outline" className="mt-4">
              <IconRefresh className="w-4 h-4 mr-2" />
              Thử lại
            </Button>
          )}
        </div>
      </Card>
    );
  }

  // Empty state
  if (isEmpty) {
    return (
      <Card className="p-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            <IconUsers className="w-8 h-8 text-gray-400" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-medium text-gray-900">Chưa có nhân viên</h3>
            <p className="text-sm text-gray-500 mt-1">
              Bắt đầu bằng cách thêm nhân viên đầu tiên vào hệ thống
            </p>
          </div>
          {onAddEmployee && (
            <Button onClick={onAddEmployee} className="mt-4">
              <IconUserPlus className="w-4 h-4 mr-2" />
              Thêm nhân viên đầu tiên
            </Button>
          )}
        </div>
      </Card>
    );
  }

  return null;
};

export default EmployeeListStates;
