/* eslint-disable react/no-unstable-default-props */
'use client';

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
import { DepartmentStatusEnum } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type AddDepartmentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (values: DepartmentFormValues) => void;
  loading?: boolean;
  department?: any; // Department data for editing
  mode?: 'create' | 'edit';
  employeeOptions?: Array<{
    value: string;
    label: string;
    employeeCode?: string;
    email?: string;
  }>;
  employeesLoading?: boolean;
  employeesError?: any;
};

export type DepartmentFormValues = {
  name: string;
  description?: string;
  managerId?: string;
  status?: DepartmentStatusEnum;
  budget?: number;
};

const validationSchema = toFormikValidationSchema(
  z.object({
    name: z.string().min(1, 'Tên phòng ban là bắt buộc'),
    description: z.string().optional().or(z.literal('')),
    managerId: z.string().optional().or(z.literal('')),
    status: z.nativeEnum(DepartmentStatusEnum).optional(),
    budget: z.number().min(0, 'Ngân sách phải >= 0').optional(),
  }),
);

const AddDepartmentDialog = ({
  open,
  onOpenChange,
  onSubmit,
  loading = false,
  department,
  mode = 'create',
  employeeOptions = [],
  employeesLoading = false,
  employeesError,
}: AddDepartmentDialogProps) => {
  const statusOptions = [
    { value: DepartmentStatusEnum.ACTIVE, label: 'Hoạt động' },
    { value: DepartmentStatusEnum.INACTIVE, label: 'Không hoạt động' },
  ];

  // Function to get initial values based on department data
  const getInitialValues = useCallback(
    (departmentData?: any): DepartmentFormValues => ({
      name: departmentData?.name || '',
      description: departmentData?.description || '',
      managerId: departmentData?.managerId || '',
      status: departmentData?.status || DepartmentStatusEnum.ACTIVE,
      budget: departmentData?.budget || undefined,
    }),
    [],
  );

  const handleClose = useCallback(
    (formikInstance: typeof formik) => {
      formikInstance.resetForm();
      onOpenChange(false);
    },
    [onOpenChange],
  );

  const handleCancel = useCallback(
    (formikInstance: typeof formik) => {
      handleClose(formikInstance);
    },
    [handleClose],
  );

  const formik = useFormik<DepartmentFormValues>({
    initialValues: getInitialValues(department),
    validationSchema,
    enableReinitialize: true, // This will reinitialize form when initialValues change
    onSubmit: async (values, { resetForm }) => {
      await onSubmit?.(values);
      if (!loading) {
        resetForm();
        handleClose(formik);
      }
    },
  });

  // Create a key to force re-render when department changes
  const formKey = `${mode}-${department?.id || 'new'}`;

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {mode === 'edit' ? 'Chỉnh sửa phòng ban' : 'Thêm phòng ban mới'}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-1">
              {mode === 'edit'
                ? 'Cập nhật thông tin phòng ban'
                : 'Nhập thông tin để tạo phòng ban mới'}
            </p>
          </div>
        </DialogHeader>

        <form
          key={formKey}
          onSubmit={formik.handleSubmit}
          className="space-y-5 mt-6"
        >
          {/* Row 1: Tên phòng ban */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Tên phòng ban
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <InputField
              id="name"
              name="name"
              placeholder="Nhập tên phòng ban"
              formik={formik}
              label=""
            />
          </div>

          {/* Row 2: Mô tả */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Mô tả
            </Label>
            <InputField
              id="description"
              name="description"
              placeholder="Nhập mô tả về phòng ban..."
              formik={formik}
              label=""
            />
          </div>

          {/* Row 3: Trạng thái */}
          <div className="space-y-2">
            <Label htmlFor="status" className="text-sm font-medium">
              Trạng thái
            </Label>
            <SelectField
              name="status"
              options={statusOptions}
              placeholder="Chọn trạng thái"
              formik={formik}
            />
          </div>

          {/* Row 4: Manager and Budget */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="managerId" className="text-sm font-medium">
                Trưởng phòng (tùy chọn)
              </Label>
              <SelectField
                name="managerId"
                options={employeeOptions}
                placeholder={
                  employeesLoading
                    ? 'Đang tải nhân viên...'
                    : 'Chọn trưởng phòng'
                }
                formik={formik}
                disabled={employeesLoading}
                buttonProps={{
                  'aria-label': 'Chọn trưởng phòng cho phòng ban',
                  'aria-describedby': employeesError
                    ? 'managerId-error'
                    : undefined,
                }}
              />
              {employeesError && (
                <p
                  id="managerId-error"
                  className="text-xs text-red-500 mt-1"
                  role="alert"
                  aria-live="polite"
                >
                  Không thể tải danh sách nhân viên
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm font-medium">
                Ngân sách
              </Label>
              <InputField
                id="budget"
                name="budget"
                type="number"
                placeholder="0"
                formik={formik}
                label=""
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleCancel(formik)}
              disabled={loading}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={loading || !formik.values.name}
              className="bg-blue-600 hover:bg-blue-700 px-6"
            >
              {loading
                ? mode === 'edit'
                  ? 'Đang cập nhật...'
                  : 'Đang thêm...'
                : mode === 'edit'
                  ? 'Cập nhật phòng ban'
                  : 'Thêm phòng ban'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </NonModalDialog>
  );
};

export default AddDepartmentDialog;
