'use client';

import type { EmployeeLevelEnum, EmployeePositionEnum } from '@/generated/graphql';
import { Button } from '@/components/shadcn-ui/button';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import BadgeStatus from '@/components/ui/badge-status';
import { EmployeeStatusEnum } from '@/generated/graphql';
import { useEmployeesList } from '@/hooks/employees/use-employees-list';
import { IconMail, IconPhone, IconSearch, IconUser } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

type Employee = {
  id: string;
  employeeCode: string;
  email: string;
  phone?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  status: string;
  employmentType: string;
  position?: EmployeePositionEnum | null;
  level?: EmployeeLevelEnum | null;
};

type EmployeeSelectionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (selectedEmployeeIds: string[]) => void;
  loading?: boolean;
  department?: {
    id: string;
    name: string;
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
  } | null;
  mode: 'add' | 'remove';
  title?: string;
  description?: string;
};

const EmployeeSelectionDialog = ({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  department,
  mode,
  title,
  description,
}: EmployeeSelectionDialogProps) => {
  const [searchText, setSearchText] = useState('');
  const [selectedEmployeeIds, setSelectedEmployeeIds] = useState<string[]>([]);

  // Get all employees for adding, or department employees for removing
  const { employees: allEmployees, loading: employeesLoading } = useEmployeesList(
    mode === 'add' ? {} : { departmentId: department?.id },
  );

  // Filter employees based on mode and search
  const availableEmployees = useMemo(() => {
    let employees: Employee[] = [];

    if (mode === 'add') {
      // For adding: show employees not in the department
      const departmentEmployeeIds = new Set(department?.employees?.map(emp => emp.id) || []);
      employees = allEmployees.filter(emp => !departmentEmployeeIds.has(emp.id));
    } else {
      // For removing: show employees in the department
      employees = (department?.employees || []).map(emp => ({
        id: emp.id,
        employeeCode: emp.employeeCode || '',
        email: emp.email || '',
        phone: emp.phone || null,
        firstName: emp.firstName || null,
        lastName: emp.lastName || null,
        status: emp.status || '',
        employmentType: emp.employmentType || '',
        position: emp.position as EmployeePositionEnum | null,
        level: emp.level as EmployeeLevelEnum | null,
      }));
    }

    // Apply search filter
    if (searchText.trim()) {
      const search = searchText.toLowerCase();
      employees = employees.filter((emp) => {
        const fullName = `${emp.firstName || ''} ${emp.lastName || ''}`.toLowerCase();
        const employeeCode = emp.employeeCode?.toLowerCase() || '';
        const email = emp.email?.toLowerCase() || '';

        return fullName.includes(search)
          || employeeCode.includes(search)
          || email.includes(search);
      });
    }

    return employees;
  }, [allEmployees, department?.employees, mode, searchText]);

  const handleEmployeeToggle = (employeeId: string) => {
    setSelectedEmployeeIds(prev =>
      prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId],
    );
  };

  const handleItemClick = (employeeId: string) => {
    handleEmployeeToggle(employeeId);
  };

  const handleItemKeyDown = (employeeId: string, event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleEmployeeToggle(employeeId);
    }
  };

  const handleSelectAll = () => {
    if (selectedEmployeeIds.length === availableEmployees.length) {
      setSelectedEmployeeIds([]);
    } else {
      setSelectedEmployeeIds(availableEmployees.map(emp => emp.id));
    }
  };

  const handleConfirm = () => {
    if (selectedEmployeeIds.length > 0) {
      onConfirm(selectedEmployeeIds);
      setSelectedEmployeeIds([]);
      setSearchText('');
    }
  };

  const handleCancel = () => {
    setSelectedEmployeeIds([]);
    setSearchText('');
    onOpenChange(false);
  };

  const getStatusColor = (status?: EmployeeStatusEnum) => {
    switch (status) {
      case EmployeeStatusEnum.ACTIVE:
        return 'green';
      case EmployeeStatusEnum.INACTIVE:
        return 'gray';
      case EmployeeStatusEnum.ON_LEAVE:
        return 'yellow';
      case EmployeeStatusEnum.TERMINATED:
        return 'red';
      default:
        return 'gray';
    }
  };

  const getStatusLabel = (status?: EmployeeStatusEnum) => {
    switch (status) {
      case EmployeeStatusEnum.ACTIVE:
        return 'Hoạt động';
      case EmployeeStatusEnum.INACTIVE:
        return 'Không hoạt động';
      case EmployeeStatusEnum.ON_LEAVE:
        return 'Nghỉ phép';
      case EmployeeStatusEnum.TERMINATED:
        return 'Đã nghỉ việc';
      default:
        return 'Không xác định';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>
            {title || (mode === 'add' ? 'Thêm nhân viên vào phòng ban' : 'Xóa nhân viên khỏi phòng ban')}
          </DialogTitle>
          <DialogDescription>
            {description || (mode === 'add'
              ? `Chọn nhân viên để thêm vào phòng ban "${department?.name}"`
              : `Chọn nhân viên để xóa khỏi phòng ban "${department?.name}"`
            )}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <div className="flex-1 flex flex-col space-y-4">
            {/* Search */}
            <div className="relative">
              <IconSearch size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Tìm kiếm nhân viên..."
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Select All */}
            {availableEmployees.length > 0 && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="select-all"
                  checked={selectedEmployeeIds.length === availableEmployees.length}
                  onCheckedChange={handleSelectAll}
                />
                <Label htmlFor="select-all" className="text-sm font-medium">
                  Chọn tất cả (
                  {availableEmployees.length}
                  {' '}
                  nhân viên)
                </Label>
              </div>
            )}

            {/* Employee List */}
            <ScrollArea className="flex-1 border rounded-md">
              {employeesLoading
                ? (
                    <div className="p-4 text-center text-gray-500">
                      Đang tải danh sách nhân viên...
                    </div>
                  )
                : availableEmployees.length === 0
                  ? (
                      <div className="p-4 text-center text-gray-500">
                        {mode === 'add'
                          ? 'Không có nhân viên nào để thêm vào phòng ban này'
                          : 'Phòng ban này chưa có nhân viên nào'}
                      </div>
                    )
                  : (
                      <div className="p-2 space-y-2">
                        {availableEmployees.map(employee => (
                          <div
                            key={employee.id}
                            className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                            role="button"
                            tabIndex={0}
                            onClick={() => handleItemClick(employee.id)}
                            onKeyDown={e => handleItemKeyDown(employee.id, e)}
                          >
                            <Checkbox
                              checked={selectedEmployeeIds.includes(employee.id)}
                              onCheckedChange={(checked) => {
                                // Directly handle the checkbox change without triggering parent click
                                setSelectedEmployeeIds(prev =>
                                  checked
                                    ? [...prev, employee.id]
                                    : prev.filter(id => id !== employee.id),
                                );
                              }}
                              onClick={e => e.stopPropagation()}
                            />

                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <IconUser size={16} className="text-blue-600" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2">
                                <p className="font-medium text-gray-900 truncate">
                                  {`${employee.firstName || ''} ${employee.lastName || ''}`.trim() || 'Không có tên'}
                                </p>
                                {employee.status && (
                                  <BadgeStatus color={getStatusColor(employee.status as EmployeeStatusEnum)}>
                                    {getStatusLabel(employee.status as EmployeeStatusEnum)}
                                  </BadgeStatus>
                                )}
                              </div>

                              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                                {employee.employeeCode && (
                                  <span>
                                    Mã:
                                    {employee.employeeCode}
                                  </span>
                                )}
                                {employee.email && (
                                  <div className="flex items-center space-x-1">
                                    <IconMail size={12} />
                                    <span className="truncate">{employee.email}</span>
                                  </div>
                                )}
                                {employee.phone && (
                                  <div className="flex items-center space-x-1">
                                    <IconPhone size={12} />
                                    <span>{employee.phone}</span>
                                  </div>
                                )}
                              </div>

                              {(employee.position || employee.level) && (
                                <div className="text-xs text-gray-400 mt-1">
                                  {[employee.position, employee.level].filter(Boolean).join(' • ')}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
            </ScrollArea>
          </div>
        </DialogBody>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel} disabled={loading}>
            Hủy
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={loading || selectedEmployeeIds.length === 0}
            className={mode === 'remove' ? 'bg-red-600 hover:bg-red-700' : ''}
          >
            {loading
              ? 'Đang xử lý...'
              : (
                  mode === 'add'
                    ? `Thêm ${selectedEmployeeIds.length} nhân viên`
                    : `Xóa ${selectedEmployeeIds.length} nhân viên`
                )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EmployeeSelectionDialog;
