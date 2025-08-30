/* eslint-disable react/no-unstable-default-props */
'use client';

import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import {
  EmployeeLevelEnum,
  EmployeePositionEnum,
  EmployeeStatusEnum,
  EmploymentTypeEnum,
} from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useEffect } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type AddEmployeeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (values: EmployeeFormValues) => void;
  loading?: boolean;
  departmentOptions?: Array<{ value: string; label: string }>;
  employee?: any; // Employee data for editing
  mode?: 'create' | 'edit';
};

export type EmployeeFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
  departmentId: string;
  salary: number;
  hireDate: Date | null;
  status: EmployeeStatusEnum;
  employmentType: EmploymentTypeEnum;
  notes: string;
  level: EmployeeLevelEnum;
  position: EmployeePositionEnum;
  performance: number;
  officialDate: string;
};

const validationSchema = toFormikValidationSchema(
  z.object({
    firstName: z.string().min(1, 'Tên là bắt buộc'),
    lastName: z.string().min(1, 'Họ là bắt buộc'),
    email: z.string().email('Email không hợp lệ').min(1, 'Email là bắt buộc'),
    phone: z.string().min(1, 'Số điện thoại là bắt buộc'),
    jobTitle: z.string().optional(),
    departmentId: z.string().optional(),
    salary: z.number().min(0, 'Lương phải lớn hơn 0').optional(),
    hireDate: z.date().nullable().optional(),
    status: z.nativeEnum(EmployeeStatusEnum, {
      required_error: 'Trạng thái là bắt buộc',
    }),
    employmentType: z.nativeEnum(EmploymentTypeEnum, {
      required_error: 'Loại hợp đồng là bắt buộc',
    }),
    notes: z.string().optional(),
    level: z.nativeEnum(EmployeeLevelEnum, {
      required_error: 'Cấp bậc là bắt buộc',
    }),
    position: z.nativeEnum(EmployeePositionEnum, {
      required_error: 'Chức vụ là bắt buộc',
    }),
    performance: z
      .number()
      .min(0, 'Hiệu suất phải từ 0 trở lên')
      .max(100, 'Hiệu suất không được vượt quá 100'),
    officialDate: z.string().optional(),
  }),
);

const AddEmployeeDialog = ({
  open,
  onOpenChange,
  onSubmit,
  loading = false,
  departmentOptions = [],
  employee,
  mode = 'create',
}: AddEmployeeDialogProps) => {
  const statusOptions = [
    { value: EmployeeStatusEnum.ACTIVE, label: 'Hoạt động' },
    { value: EmployeeStatusEnum.INACTIVE, label: 'Không hoạt động' },
    { value: EmployeeStatusEnum.ON_LEAVE, label: 'Nghỉ phép' },
    { value: EmployeeStatusEnum.TERMINATED, label: 'Đã nghỉ việc' },
  ];

  // Helper function to safely parse date
  const parseDate = (dateValue?: string | number): Date | null => {
    if (!dateValue) {
      return null;
    }

    try {
      // Handle Unix timestamp (string of numbers)
      if (typeof dateValue === 'string' && /^\d+$/.test(dateValue)) {
        const timestamp = Number.parseInt(dateValue);
        const date = new Date(timestamp);
        return Number.isNaN(date.getTime()) ? null : date;
      }

      // Handle ISO string or other date formats
      const date = new Date(dateValue);
      return Number.isNaN(date.getTime()) ? null : date;
    } catch (error) {
      console.warn('Failed to parse date:', dateValue, error);
      return null;
    }
  };

  // Function to get initial values based on employee data
  const getInitialValues = useCallback(
    (employeeData?: any): EmployeeFormValues => {
      const departmentId
        = employeeData?.departmentId || employeeData?.department?.id || '';

      // Debug: Log the values to understand the issue
      if (mode === 'edit' && employeeData) {
        console.warn('Debug - Employee data:', {
          employeeData,
          extractedDepartmentId: departmentId,
          departmentOptions,
          optionValues: departmentOptions.map(opt => opt.value),
          hireDate: employeeData?.hireDate,
          officialDate: employeeData?.officialDate,
        });
      }

      // Don't validate against departmentOptions here as they might not be loaded yet
      // Let the SelectField handle the validation
      return {
        firstName: employeeData?.firstName || '',
        lastName: employeeData?.lastName || '',
        email: employeeData?.email || '',
        phone: employeeData?.phone || '',
        jobTitle: employeeData?.jobTitle || '',
        departmentId,
        salary: employeeData?.salary || 0,
        hireDate: parseDate(employeeData?.hireDate),
        status: employeeData?.status || EmployeeStatusEnum.ACTIVE,
        employmentType:
          employeeData?.employmentType || EmploymentTypeEnum.FULL_TIME,
        notes: employeeData?.notes || '',
        level: employeeData?.level || EmployeeLevelEnum.JUNIOR,
        position: employeeData?.position || EmployeePositionEnum.STAFF,
        performance: employeeData?.performance || 0,
        officialDate: employeeData?.officialDate || '',
      };
    },
    [departmentOptions, mode],
  );

  // Get default empty values for form reset
  const getEmptyValues = useCallback(
    (): EmployeeFormValues => ({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      jobTitle: '',
      departmentId: '',
      salary: 0,
      hireDate: null,
      status: EmployeeStatusEnum.ACTIVE,
      employmentType: EmploymentTypeEnum.FULL_TIME,
      notes: '',
      level: EmployeeLevelEnum.JUNIOR,
      position: EmployeePositionEnum.STAFF,
      performance: 0,
      officialDate: '',
    }),
    [],
  );

  const handleClose = useCallback(() => {
    onOpenChange(false);
    // Form will be reset by useEffect when open becomes false
  }, [onOpenChange]);

  const handleCancel = useCallback(() => {
    handleClose();
  }, [handleClose]);

  const formik = useFormik<EmployeeFormValues>({
    initialValues: getInitialValues(employee),
    validationSchema,
    enableReinitialize: true, // This will reinitialize form when initialValues change
    onSubmit: (values, { resetForm }) => {
      try {
        if (onSubmit) {
          onSubmit(values);
        }
        if (mode === 'create') {
          resetForm();
        }
        handleClose();
      } catch (error) {
        // Handle error if needed
        console.error('Form submission error:', error);
      }
    },
  });

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {
      // Small delay to ensure dialog animation completes before reset
      const timer = setTimeout(() => {
        formik.resetForm({
          values: getEmptyValues(),
        });
      }, 100);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Create a key to force re-render when employee changes
  const formKey = `${mode}-${employee?.id || 'new'}`;
  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto p-6">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {mode === 'edit' ? 'Chỉnh sửa nhân viên' : 'Thêm nhân viên mới'}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-1">
              {mode === 'edit'
                ? 'Cập nhật thông tin nhân viên'
                : 'Nhập thông tin để thêm nhân viên mới vào công ty'}
            </p>
          </div>
        </DialogHeader>
        <form
          key={formKey}
          onSubmit={formik.handleSubmit}
          className="space-y-5 mt-6"
        >
          {/* Row 1: Họ tên và Email */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm font-medium">
                Họ tên
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="lastName"
                name="lastName"
                placeholder="Nhập họ tên"
                formik={formik}
                label=""
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="email"
                name="email"
                type="email"
                placeholder="example@company.com"
                formik={formik}
                label=""
              />
            </div>
          </div>
          {/* Row 2: Số điện thoại và Vị trí */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Số điện thoại
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="phone"
                name="phone"
                placeholder="0901234567"
                formik={formik}
                label=""
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobTitle" className="text-sm font-medium">
                Vị trí
              </Label>
              <InputField
                id="jobTitle"
                name="jobTitle"
                placeholder="Nhập vị trí công việc"
                formik={formik}
                label=""
              />
            </div>
          </div>
          {/* Row 3: Phòng ban và Lương */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departmentId" className="text-sm font-medium">
                Phòng ban
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <SelectField
                key={`departmentId-${employee?.id || 'new'}-${mode}`}
                name="departmentId"
                options={departmentOptions}
                placeholder="Chọn phòng ban"
                formik={formik}
                selected={formik.values.departmentId}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary" className="text-sm font-medium">
                Lương (VND)
              </Label>
              <InputField
                id="salary"
                name="salary"
                type="number"
                placeholder="0"
                formik={formik}
                label=""
                min="0"
              />
            </div>
          </div>
          {/* Row 4: Ngày vào làm và Ngày chính thức */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hireDate" className="text-sm font-medium">
                Ngày vào làm
              </Label>
              <DatePickerField
                selected={formik.values.hireDate || undefined}
                onSelect={date =>
                  formik.setFieldValue('hireDate', date || null)}
                mode="single"
                placeholder="dd/mm/yyyy"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="officialDate" className="text-sm font-medium">
                Ngày chính thức
              </Label>
              <DatePickerField
                selected={
                  formik.values.officialDate
                    ? parseDate(formik.values.officialDate) || undefined
                    : undefined
                }
                onSelect={date =>
                  formik.setFieldValue(
                    'officialDate',
                    date ? date.toISOString().split('T')[0] : '',
                  )}
                mode="single"
                placeholder="dd/mm/yyyy"
              />
            </div>
          </div>
          {/* Row 5: Trạng thái và Hiệu suất */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-medium">
                Trạng thái
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <SelectField
                name="status"
                options={statusOptions}
                placeholder="Chọn trạng thái"
                formik={formik}
                selected={formik.values.status}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="performance" className="text-sm font-medium">
                Hiệu suất (%)
              </Label>
              <InputField
                id="performance"
                name="performance"
                type="number"
                placeholder="Nhập hiệu suất (0-100)"
                formik={formik}
                label=""
                min={0}
                max={100}
              />
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={loading}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={
                loading
                || !formik.values.lastName
                || !formik.values.email
                || !formik.values.phone
                || !formik.values.departmentId
                || !formik.values.status
              }
              className="bg-blue-600 hover:bg-blue-700 px-6"
            >
              {loading
                ? mode === 'edit'
                  ? 'Đang cập nhật...'
                  : 'Đang thêm...'
                : mode === 'edit'
                  ? 'Cập nhật nhân viên'
                  : 'Thêm nhân viên'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </NonModalDialog>
  );
};

export default AddEmployeeDialog;
