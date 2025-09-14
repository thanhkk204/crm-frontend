'use client';

import { IconBuilding, IconCalendar, IconUser } from '@tabler/icons-react';
import { Card } from '@/components/shadcn-ui/card';
import BadgeStatus from '@/components/ui/badge-status';
import { DepartmentStatusEnum } from '@/generated/graphql';
import DepartmentActionsPopover from './department-actions-popover';

type EnhancedDepartmentCardProps = {
  id: string;
  name: string;
  description: string;
  manager: string;
  employeeCount: number;
  isActive: boolean; // Keep for backward compatibility
  status?: DepartmentStatusEnum; // New field
  createdAt?: string;
  type: string;
  employees?: Array<{
    id: string;
    employeeCode?: string;
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    status?: string;
    employmentType?: string;
    position?: string;
    level?: string;
  }>;
  onViewDetails?: (department: any) => void;
  onEdit?: (department: any) => void;
  onDelete?: (department: any) => void;
  onViewEmployees?: (department: any) => void;
  onAddEmployee?: (department: any) => void;
  onManageSettings?: (department: any) => void;
  // Loading states for individual operations
  isDeleting?: boolean;
  isUpdating?: boolean;
  isManagingEmployees?: boolean;
};

const EnhancedDepartmentCard = ({
  id,
  name,
  description,
  manager,
  employeeCount,
  isActive,
  status,
  createdAt,
  type,
  employees,
  onViewDetails,
  onEdit,
  onDelete,
  onViewEmployees,
  onAddEmployee,
  onManageSettings,
  isDeleting = false,
  isUpdating = false,
  isManagingEmployees = false,
}: EnhancedDepartmentCardProps) => {
  const department = {
    id,
    name,
    description,
    manager,
    employeeCount,
    isActive,
    status,
    createdAt,
    type,
    employees,
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) {
      return 'N/A';
    }
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  return (
    <Card className="p-6 hover:shadow-md transition-shadow duration-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <IconBuilding size={20} className="text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{name}</h3>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <BadgeStatus
              color={
                status === DepartmentStatusEnum.ACTIVE || isActive
                  ? 'green'
                  : 'gray'
              }
            >
              {status === DepartmentStatusEnum.ACTIVE || isActive
                ? 'Hoạt động'
                : 'Không hoạt động'}
            </BadgeStatus>
            <DepartmentActionsPopover
              department={department}
              onViewDetails={onViewDetails}
              onEdit={onEdit}
              onDelete={onDelete}
              onViewEmployees={onViewEmployees}
              onAddEmployee={onAddEmployee}
              onManageSettings={onManageSettings}
              isDeleting={isDeleting}
              isUpdating={isUpdating}
              isManagingEmployees={isManagingEmployees}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="text-sm text-gray-600 line-clamp-2">
            {description || 'Không có mô tả'}
          </p>
        </div>

        {/* Stats */}
        <div className="space-y-3">
          {/* Manager */}
          <div className="flex items-center space-x-2 text-sm">
            <IconUser size={16} className="text-gray-400" />
            <span className="text-gray-600">Trưởng phòng:</span>
            <span className="font-medium text-gray-900">
              {manager || 'Chưa có'}
            </span>
          </div>

          {/* Employee Count */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm">
              <IconUser size={16} className="text-gray-400" />
              <span className="text-gray-600">Nhân viên:</span>
              <span className="font-medium text-gray-900">
                {employeeCount}
                {' '}
                nhân viên
              </span>
            </div>
          </div>

          {/* Created Date */}
          {createdAt && (
            <div className="flex items-center space-x-2 text-sm">
              <IconCalendar size={16} className="text-gray-400" />
              <span className="text-gray-600">Ngày tạo:</span>
              <span className="text-gray-900">{formatDate(createdAt)}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default EnhancedDepartmentCard;
