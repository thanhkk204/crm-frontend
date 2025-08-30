'use client';

import { Badge } from '@/components/shadcn-ui/badge';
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
import {
  EmployeeLevelEnum,
  EmployeePositionEnum,
  EmployeeStatusEnum,
  EmploymentTypeEnum,
} from '@/generated/graphql';
import {
  IconBuilding,
  IconCalendar,
  IconClock,
  IconCurrencyDollar,
  IconEdit,
  IconFileText,
  IconMail,
  IconPhone,
  IconTrendingUp,
  IconUser,
  IconUserCheck,
} from '@tabler/icons-react';

type EmployeeDetailsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee?: {
    id: string;
    employeeCode: string;
    email: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    jobTitle?: string;
    salary?: number;
    hireDate?: string;
    terminationDate?: string;
    officialDate?: string;
    status: string;
    employmentType: string;
    roleId?: string;
    notes?: string;
    level?: EmployeeLevelEnum;
    position?: EmployeePositionEnum;
    performance?: number;
    createdAt: string;
    updatedAt: string;
    workspaceMemberId?: string;
    department?: {
      id: string;
      name: string;
      status: string;
      description?: string;
    };
  };
  onEdit?: (employee: any) => void;
  onDelete?: (employee: any) => void;
};

const EmployeeDetailsDialog = ({
  open,
  onOpenChange,
  employee,
  onEdit,
  onDelete,
}: EmployeeDetailsDialogProps) => {
  if (!employee) {
    return null;
  }

  const fullName
    = `${employee.firstName || ''} ${employee.lastName || ''}`.trim();
  const displayName
    = fullName || employee.employeeCode || 'Nhân viên không xác định';

  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) {
      return 'Chưa xác định';
    }

    // Handle both ISO date string and Unix timestamp
    const date
      = typeof dateString === 'string' && dateString.includes('-')
        ? new Date(dateString)
        : new Date(Number.parseInt(dateString));

    return date.toLocaleDateString('vi-VN');
  };

  // Format currency helper
  const formatCurrency = (amount?: number) => {
    if (!amount) {
      return 'Chưa cập nhật';
    }
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  // Status mapping
  const statusMap: Record<
    string,
    { label: string; color: 'green' | 'yellow' | 'gray' | 'red' }
  > = {
    [EmployeeStatusEnum.ACTIVE]: { label: 'Hoạt động', color: 'green' },
    [EmployeeStatusEnum.INACTIVE]: { label: 'Không hoạt động', color: 'red' },
    [EmployeeStatusEnum.ON_LEAVE]: { label: 'Nghỉ phép', color: 'yellow' },
    [EmployeeStatusEnum.TERMINATED]: { label: 'Đã nghỉ việc', color: 'gray' },
  };

  // Employment type mapping
  const employmentTypeMap: Record<string, string> = {
    [EmploymentTypeEnum.FULL_TIME]: 'Toàn thời gian',
    [EmploymentTypeEnum.PART_TIME]: 'Bán thời gian',
    [EmploymentTypeEnum.CONTRACT]: 'Hợp đồng',
    [EmploymentTypeEnum.INTERN]: 'Thực tập',
    [EmploymentTypeEnum.FREELANCE]: 'Freelance',
    [EmploymentTypeEnum.CONSULTANT]: 'Tư vấn',
  };

  // Position mapping
  const positionMap: Record<EmployeePositionEnum, string> = {
    [EmployeePositionEnum.CHAIRMAN]: 'Chủ tịch',
    [EmployeePositionEnum.VICE_CHAIRMAN]: 'Phó chủ tịch',
    [EmployeePositionEnum.GENERAL_DIRECTOR]: 'Tổng giám đốc',
    [EmployeePositionEnum.DIRECTOR]: 'Giám đốc',
    [EmployeePositionEnum.DEPUTY_DIRECTOR]: 'Phó giám đốc',
    [EmployeePositionEnum.CEO]: 'CEO',
    [EmployeePositionEnum.CFO]: 'CFO',
    [EmployeePositionEnum.CTO]: 'CTO',
    [EmployeePositionEnum.COO]: 'COO',
    [EmployeePositionEnum.SENIOR_MANAGER]: 'Trưởng phòng cấp cao',
    [EmployeePositionEnum.MANAGER]: 'Trưởng phòng',
    [EmployeePositionEnum.DEPUTY_MANAGER]: 'Phó phòng',
    [EmployeePositionEnum.SUPERVISOR]: 'Giám sát',
    [EmployeePositionEnum.LEADER]: 'Nhóm trưởng',
    [EmployeePositionEnum.STAFF]: 'Nhân viên',
  };

  // Level mapping
  const levelMap: Record<EmployeeLevelEnum, string> = {
    [EmployeeLevelEnum.INTERN]: 'Thực tập',
    [EmployeeLevelEnum.JUNIOR]: 'Junior',
    [EmployeeLevelEnum.SENIOR]: 'Senior',
    [EmployeeLevelEnum.LEAD]: 'Lead',
    [EmployeeLevelEnum.MANAGER]: 'Manager',
    [EmployeeLevelEnum.CEO]: 'CEO',
  };

  const status = statusMap[employee.status] || {
    label: employee.status,
    color: 'gray',
  };

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <IconUser size={32} className="text-blue-600" />
            </div>
            <div>
              <DialogTitle className="text-xl font-semibold text-gray-900">
                {displayName}
              </DialogTitle>
              <p className="text-sm text-gray-600 mt-1">
                {employee.jobTitle || 'Chưa xác định chức vụ'}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <BadgeStatus color={status.color}>{status.label}</BadgeStatus>
                <Badge variant="outline" className="text-xs">
                  {employee.employeeCode}
                </Badge>
              </div>
            </div>
          </div>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6 py-4">
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Thông tin liên hệ
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-white rounded-full">
                    <IconMail size={16} className="text-gray-600" />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">
                      Email
                    </Label>
                    <p className="text-sm text-gray-900">{employee.email}</p>
                  </div>
                </div>

                {employee.phone && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="p-2 bg-white rounded-full">
                      <IconPhone size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Số điện thoại
                      </Label>
                      <p className="text-sm text-gray-900">{employee.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Job Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Thông tin công việc
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">
                    Loại hợp đồng
                  </Label>
                  <p className="text-sm text-gray-900">
                    {employmentTypeMap[employee.employmentType]
                      || employee.employmentType}
                  </p>
                </div>

                {employee.position && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-500">
                      Chức vụ
                    </Label>
                    <p className="text-sm text-gray-900">
                      {positionMap[employee.position] || employee.position}
                    </p>
                  </div>
                )}

                {employee.level && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-500">
                      Cấp bậc
                    </Label>
                    <p className="text-sm text-gray-900">
                      {levelMap[employee.level] || employee.level}
                    </p>
                  </div>
                )}

                {employee.department && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-500">
                      Phòng ban
                    </Label>
                    <div className="flex items-center space-x-2">
                      <IconBuilding size={16} className="text-gray-400" />
                      <p className="text-sm text-gray-900">
                        {employee.department.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Employment Dates */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Thông tin thời gian
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <IconCalendar size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">
                      Ngày vào làm
                    </Label>
                    <p className="text-sm font-semibold text-blue-600">
                      {formatDate(employee.hireDate)}
                    </p>
                  </div>
                </div>

                {employee.officialDate && (
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="p-2 bg-green-100 rounded-full">
                      <IconUserCheck size={16} className="text-green-600" />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Ngày chính thức
                      </Label>
                      <p className="text-sm font-semibold text-green-600">
                        {formatDate(employee.officialDate)}
                      </p>
                    </div>
                  </div>
                )}

                {employee.terminationDate && (
                  <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                    <div className="p-2 bg-red-100 rounded-full">
                      <IconClock size={16} className="text-red-600" />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Ngày nghỉ việc
                      </Label>
                      <p className="text-sm font-semibold text-red-600">
                        {formatDate(employee.terminationDate)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Financial & Performance Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Thông tin lương & hiệu suất
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {employee.salary && (
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="p-2 bg-green-100 rounded-full">
                      <IconCurrencyDollar
                        size={16}
                        className="text-green-600"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Lương
                      </Label>
                      <p className="text-sm font-semibold text-green-600">
                        {formatCurrency(employee.salary)}
                      </p>
                    </div>
                  </div>
                )}

                {employee.performance !== null
                  && employee.performance !== undefined && (
                  <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <IconTrendingUp size={16} className="text-purple-600" />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Hiệu suất
                      </Label>
                      <p className="text-sm font-semibold text-purple-600">
                        {employee.performance}
                        %
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Notes */}
            {employee.notes && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">Ghi chú</h3>

                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-white rounded-full">
                    <IconFileText size={16} className="text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 whitespace-pre-wrap">
                      {employee.notes}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* System Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Thông tin hệ thống
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">
                    Ngày tạo
                  </Label>
                  <p className="text-sm text-gray-900">
                    {formatDate(employee.createdAt)}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">
                    Cập nhật lần cuối
                  </Label>
                  <p className="text-sm text-gray-900">
                    {formatDate(employee.updatedAt)}
                  </p>
                </div>

                {employee.workspaceMemberId && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-500">
                      Workspace Member ID
                    </Label>
                    <p className="text-sm text-gray-900 font-mono">
                      {employee.workspaceMemberId}
                    </p>
                  </div>
                )}

                {employee.roleId && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-500">
                      Role ID
                    </Label>
                    <p className="text-sm text-gray-900 font-mono">
                      {employee.roleId}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </DialogBody>

        {/* Action Buttons */}
        <DialogFooter>
          <div className="flex justify-between items-center pt-4">
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => onEdit?.(employee)}>
                <IconEdit size={16} className="mr-2" />
                Chỉnh sửa
              </Button>
            </div>

            <div className="flex space-x-2">
              <Button
                variant="destructive"
                onClick={() => onDelete?.(employee)}
              >
                Xóa nhân viên
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default EmployeeDetailsDialog;
