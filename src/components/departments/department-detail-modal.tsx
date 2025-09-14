'use client';

import { IconBuilding, IconUser, IconUsers } from '@tabler/icons-react';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import BadgeStatus from '@/components/ui/badge-status';
import { DepartmentStatusEnum } from '@/generated/graphql';

type DepartmentDetailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  department?: {
    id: string;
    name: string;
    description?: string;
    status: DepartmentStatusEnum;
    managerId?: string;
    manager?: {
      id: string;
      firstName?: string;
      lastName?: string;
      employeeCode?: string;
      email?: string;
    };
    employeeCount?: number;
    budget?: number;
    employees?: Array<{
      id: string;
      firstName?: string;
      lastName?: string;
      employeeCode?: string;
    }>;
  };
  onEdit?: (department: any) => void;
  onDelete?: (department: any) => void;
  onViewEmployees?: (department: any) => void;
  onAddEmployee?: (department: any) => void;
  onRemoveEmployee?: (department: any) => void;
};

const DepartmentDetailModal = ({
  open,
  onOpenChange,
  department,
  onEdit,
  onDelete,
  onViewEmployees,
  onAddEmployee,
  onRemoveEmployee,
}: DepartmentDetailModalProps) => {
  if (!department) {
    return null;
  }

  const managerName = department.manager
    ? `${department.manager.firstName || ''} ${department.manager.lastName || ''}`.trim()
    : 'Chưa có trưởng phòng';

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <IconBuilding size={20} className="text-blue-600" />
            </div>
            <div>
              <DialogTitle className="text-xl font-semibold text-gray-900">
                {department.name}
              </DialogTitle>
              <p className="text-sm text-gray-500 mt-1">
                Chi tiết thông tin phòng ban
              </p>
            </div>
          </div>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Thông tin cơ bản
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">
                    Tên phòng ban
                  </Label>
                  <p className="text-sm text-gray-900">{department.name}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">
                    Trạng thái
                  </Label>
                  <div>
                    <BadgeStatus
                      color={
                        department.status === DepartmentStatusEnum.ACTIVE
                          ? 'green'
                          : 'gray'
                      }
                    >
                      {department.status === DepartmentStatusEnum.ACTIVE
                        ? 'Hoạt động'
                        : 'Không hoạt động'}
                    </BadgeStatus>
                  </div>
                </div>
              </div>

              {department.description && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">
                    Mô tả
                  </Label>
                  <p className="text-sm text-gray-900">
                    {department.description}
                  </p>
                </div>
              )}
            </div>

            {/* Manager Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Trưởng phòng
              </h3>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="p-2 bg-white rounded-full">
                  <IconUser size={16} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {managerName}
                  </p>
                  {department.manager?.email && (
                    <p className="text-xs text-gray-500">
                      {department.manager.email}
                    </p>
                  )}
                  {department.manager?.employeeCode && (
                    <p className="text-xs text-gray-500">
                      Mã NV:
                      {department.manager.employeeCode}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Thống kê</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <IconUsers size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Số nhân viên
                    </p>
                    <p className="text-lg font-semibold text-blue-600">
                      {department.employeeCount || 0}
                    </p>
                  </div>
                </div>

                {/* {department.budget && (
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="p-2 bg-green-100 rounded-full">
                      <IconCurrencyDollar size={16} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Ngân sách</p>
                      <p className="text-lg font-semibold text-green-600">
                        {department.budget.toLocaleString('vi-VN')}
                        {' '}
                        VNĐ
                      </p>
                    </div>
                  </div>
                )} */}
              </div>
            </div>

            {/* Employee List Preview */}
            {department.employees && department.employees.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">
                    Nhân viên
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewEmployees?.(department)}
                  >
                    Xem tất cả
                  </Button>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {department.employees.slice(0, 8).map((employee) => {
                    const fullName
                      = `${employee.firstName || ''} ${employee.lastName || ''}`.trim();
                    const displayName
                      = fullName
                        || (employee as any).email
                        || 'Nhân viên không xác định';

                    return (
                      <div
                        key={employee.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-white rounded-full">
                            <IconUser size={14} className="text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {displayName}
                            </p>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              {employee.employeeCode && (
                                <span>
                                  Mã NV:
                                  {employee.employeeCode}
                                </span>
                              )}
                              {(employee as any).position && (
                                <span>
                                  •
                                  {(employee as any).position}
                                </span>
                              )}
                              {(employee as any).level && (
                                <span>
                                  •
                                  {(employee as any).level}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          {(employee as any).status && (
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                (employee as any).status === 'ACTIVE'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {(employee as any).status === 'ACTIVE'
                                ? 'Hoạt động'
                                : 'Không hoạt động'}
                            </span>
                          )}
                          {(employee as any).employmentType && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                              {(employee as any).employmentType === 'FULL_TIME'
                                ? 'Toàn thời gian'
                                : (employee as any).employmentType
                                  === 'PART_TIME'
                                    ? 'Bán thời gian'
                                    : (employee as any).employmentType
                                      === 'CONTRACT'
                                        ? 'Hợp đồng'
                                        : (employee as any).employmentType
                                          === 'INTERN'
                                            ? 'Thực tập'
                                            : (employee as any).employmentType}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {department.employees.length > 8 && (
                    <div className="text-center py-3 border-t border-gray-200">
                      <p className="text-sm text-gray-500">
                        và
                        {' '}
                        {department.employees.length - 8}
                        {' '}
                        nhân viên khác...
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </DialogBody>

        {/* Action Buttons */}
        <DialogFooter>
          <div className="flex justify-between items-center pt-4">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => onAddEmployee?.(department)}
                className="text-green-600 border-green-200 hover:bg-green-50 mx-3"
              >
                Thêm nhân viên
              </Button>
              {department.employees && department.employees.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => onRemoveEmployee?.(department)}
                  className="text-red-600 border-red-200 hover:bg-red-50 ml-2"
                >
                  Xóa nhân viên
                </Button>
              )}
            </div>

            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => onEdit?.(department)}>
                Chỉnh sửa
              </Button>
              <Button
                variant="destructive"
                onClick={() => onDelete?.(department)}
              >
                Xóa phòng ban
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default DepartmentDetailModal;
