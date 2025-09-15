'use client';

import { useFormik } from 'formik';
import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import {
  KpiCategory,
  KpiPriority,
  KpiStatusEnum,
  KpiSubjectType,
  KpiType,
  use_CreateKpiMutation,
  use_UpdateKpiMutation,
} from '@/generated/graphql';
import {
  KPI_CATEGORY_LABELS,
  KPI_PRIORITY_LABELS_ALT,
  KPI_STATUS_LABELS,
  KPI_SUBJECT_TYPE_LABELS_ALT,
  KPI_TYPE_LABELS,
} from '@/utils/kpi-enum-mappings';

type CreateKpiDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (values: KpiFormValues) => void;
  loading?: boolean;
  kpi?: any; // KPI data for editing
  mode?: 'create' | 'edit';
  onSuccess?: () => void;
};

export type KpiFormValues = {
  name: string;
  description?: string;
  type: KpiType | '';
  category: KpiCategory | '';
  subjectType: KpiSubjectType | '';
  priority: KpiPriority;
  status: KpiStatusEnum;
  targetValue: number;
  unit: string;
  startDate: Date | null;
  endDate: Date | null;
  notes?: string;
  autoUpdate?: boolean;
};

const validationSchema = toFormikValidationSchema(
  z.object({
    name: z.string().min(1, 'Tên KPI không được để trống'),
    description: z.string().optional().or(z.literal('')),
    type: z.nativeEnum(KpiType, {
      required_error: 'Loại KPI không được để trống',
    }),
    category: z.nativeEnum(KpiCategory, {
      required_error: 'Danh mục KPI không được để trống',
    }),
    subjectType: z.nativeEnum(KpiSubjectType, {
      required_error: 'Loại chủ thể không được để trống',
    }),
    targetValue: z.number().min(0, 'Giá trị mục tiêu phải >= 0'),
    unit: z.string().min(1, 'Đơn vị không được để trống'),
    startDate: z.date({ required_error: 'Ngày bắt đầu không được để trống' }),
    endDate: z.date({ required_error: 'Ngày kết thúc không được để trống' }),
    notes: z.string().optional().or(z.literal('')),
  }),
);

const CreateKpiDialog = ({
  open,
  onOpenChange,
  onSubmit,
  loading = false,
  kpi,
  mode = 'create',
  onSuccess,
}: CreateKpiDialogProps) => {
  const [createKpi, { loading: createLoading }] = use_CreateKpiMutation();
  const [updateKpi, { loading: updateLoading }] = use_UpdateKpiMutation();
  const isLoading = loading || createLoading || updateLoading;

  // Options for select fields - Memoized for performance
  const typeOptions = useMemo(
    () => [
      { value: KpiType.REVENUE, label: KPI_TYPE_LABELS[KpiType.REVENUE] },
      { value: KpiType.LEAD, label: KPI_TYPE_LABELS[KpiType.LEAD] },
      {
        value: KpiType.OPERATING_COST,
        label: KPI_TYPE_LABELS[KpiType.OPERATING_COST],
      },
      {
        value: KpiType.CONVERSION_RATE,
        label: KPI_TYPE_LABELS[KpiType.CONVERSION_RATE],
      },
    ],
    [],
  );

  const categoryOptions = useMemo(
    () => [
      {
        value: KpiCategory.SALES,
        label: KPI_CATEGORY_LABELS[KpiCategory.SALES],
      },
      {
        value: KpiCategory.MARKETING,
        label: KPI_CATEGORY_LABELS[KpiCategory.MARKETING],
      },
      {
        value: KpiCategory.FINANCE,
        label: KPI_CATEGORY_LABELS[KpiCategory.FINANCE],
      },
      {
        value: KpiCategory.OPERATIONS,
        label: KPI_CATEGORY_LABELS[KpiCategory.OPERATIONS],
      },
    ],
    [],
  );

  const subjectTypeOptions = useMemo(
    () => [
      {
        value: KpiSubjectType.EMPLOYEE,
        label: KPI_SUBJECT_TYPE_LABELS_ALT[KpiSubjectType.EMPLOYEE],
      },
      {
        value: KpiSubjectType.DEPARTMENT,
        label: KPI_SUBJECT_TYPE_LABELS_ALT[KpiSubjectType.DEPARTMENT],
      },
      {
        value: KpiSubjectType.TEAM,
        label: KPI_SUBJECT_TYPE_LABELS_ALT[KpiSubjectType.TEAM],
      },
    ],
    [],
  );

  const priorityOptions = useMemo(
    () => [
      {
        value: KpiPriority.LOW,
        label: KPI_PRIORITY_LABELS_ALT[KpiPriority.LOW],
      },
      {
        value: KpiPriority.MEDIUM,
        label: KPI_PRIORITY_LABELS_ALT[KpiPriority.MEDIUM],
      },
      {
        value: KpiPriority.HIGH,
        label: KPI_PRIORITY_LABELS_ALT[KpiPriority.HIGH],
      },
      {
        value: KpiPriority.CRITICAL,
        label: KPI_PRIORITY_LABELS_ALT[KpiPriority.CRITICAL],
      },
    ],
    [],
  );

  const statusOptions = useMemo(
    () => [
      {
        value: KpiStatusEnum.DRAFT,
        label: KPI_STATUS_LABELS[KpiStatusEnum.DRAFT],
      },
      {
        value: KpiStatusEnum.ACTIVE,
        label: KPI_STATUS_LABELS[KpiStatusEnum.ACTIVE],
      },
      {
        value: KpiStatusEnum.COMPLETED,
        label: KPI_STATUS_LABELS[KpiStatusEnum.COMPLETED],
      },
      {
        value: KpiStatusEnum.CANCELLED,
        label: KPI_STATUS_LABELS[KpiStatusEnum.CANCELLED],
      },
    ],
    [],
  );

  // Function to get initial values based on KPI data
  const getInitialValues = useCallback(
    (kpiData?: any): KpiFormValues => ({
      name: kpiData?.name || '',
      description: kpiData?.description || '',
      type: kpiData?.type || '',
      category: kpiData?.category || '',
      subjectType: kpiData?.subjectType || '',
      priority: kpiData?.priority || KpiPriority.MEDIUM,
      status: kpiData?.status || KpiStatusEnum.DRAFT,
      targetValue: kpiData?.targetValue || 0,
      unit: kpiData?.unit || '',
      startDate: kpiData?.startDate ? new Date(kpiData.startDate) : null,
      endDate: kpiData?.endDate ? new Date(kpiData.endDate) : null,
      notes: kpiData?.notes || '',
      autoUpdate: kpiData?.autoUpdate || false,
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

  const formik = useFormik<KpiFormValues>({
    initialValues: getInitialValues(kpi),
    validationSchema,
    enableReinitialize: true, // This will reinitialize form when initialValues change
    onSubmit: async (values, { resetForm }) => {
      if (onSubmit) {
        await onSubmit(values);
        if (!isLoading) {
          resetForm();
          handleClose(formik);
        }
      } else {
        // Handle both create and update
        try {
          if (mode === 'edit' && kpi?.id) {
            // Update existing KPI
            const result = await updateKpi({
              variables: {
                updateKpiId: kpi.id,
                input: {
                  name: values.name,
                  description: values.description || undefined,
                  type: values.type as KpiType,
                  subjectType: values.subjectType as KpiSubjectType,
                  priority: values.priority,
                  status: values.status,
                  targetValue: values.targetValue,
                  unit: values.unit || undefined,
                  startDate: values.startDate!.toISOString(),
                  endDate: values.endDate!.toISOString(),
                  notes: values.notes || undefined,
                  autoUpdate: values.autoUpdate || false,
                },
              },
            });

            if (result.data) {
              toast.success('KPI đã được cập nhật thành công');
              if (!isLoading) {
                resetForm();
                handleClose(formik);
                onSuccess?.();
              }
            }
          } else {
            // Create new KPI
            const result = await createKpi({
              variables: {
                input: {
                  name: values.name,
                  description: values.description || undefined,
                  type: values.type as KpiType,
                  category: values.category as KpiCategory,
                  subjectType: values.subjectType as KpiSubjectType,
                  priority: values.priority,
                  status: values.status,
                  targetValue: values.targetValue,
                  unit: values.unit || undefined,
                  startDate: values.startDate!.toISOString(),
                  endDate: values.endDate!.toISOString(),
                  notes: values.notes || undefined,
                  autoUpdate: values.autoUpdate || false,
                },
              },
            });

            if (result.data) {
              toast.success('KPI đã được tạo thành công');
              if (!isLoading) {
                resetForm();
                handleClose(formik);
                onSuccess?.();
              }
            }
          }
        } catch (error) {
          console.error('Error with KPI:', error);
          toast.error(
            mode === 'edit'
              ? 'Không thể cập nhật KPI. Vui lòng thử lại.'
              : 'Không thể tạo KPI. Vui lòng thử lại.',
          );
        }
      }
    },
    validateOnChange: false, // Ngăn validation real-time
    validateOnBlur: true, // Chỉ validate khi blur
  });

  // Create a key to force re-render when KPI changes
  const formKey = `${mode}-${kpi?.id || 'new'}`;

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {mode === 'edit' ? 'Chỉnh sửa KPI' : 'Tạo KPI mới'}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-1">
              {mode === 'edit'
                ? 'Cập nhật thông tin KPI'
                : 'Tạo một KPI mới để theo dõi hiệu suất và mục tiêu của tổ chức'}
            </p>
          </div>
        </DialogHeader>

        <form
          key={formKey}
          onSubmit={formik.handleSubmit}
          className="space-y-5 mt-6"
        >
          {/* Row 1: Tên KPI */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Tên KPI
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <InputField
              id="name"
              name="name"
              placeholder="Nhập tên KPI"
              formik={formik}
              label=""
            />
          </div>

          {/* Row 2: Mô tả */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Mô tả
            </Label>
            <TextAreaField
              name="description"
              placeholder="Nhập mô tả KPI..."
              formik={formik}
              label=""
            />
          </div>

          {/* Row 3: Loại KPI */}
          <div className="space-y-2">
            <Label htmlFor="type" className="text-sm font-medium">
              Loại KPI
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <SelectField
              name="type"
              options={typeOptions}
              placeholder="Chọn loại KPI"
              formik={formik}
            />
          </div>

          {/* Row 4: Danh mục & Đối tượng */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm font-medium">
                Danh mục
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <SelectField
                name="category"
                options={categoryOptions}
                placeholder="Chọn danh mục"
                formik={formik}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subjectType" className="text-sm font-medium">
                Đối tượng
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <SelectField
                name="subjectType"
                options={subjectTypeOptions}
                placeholder="Chọn đối tượng"
                formik={formik}
              />
            </div>
          </div>

          {/* Row 5: Độ ưu tiên & Trạng thái */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-sm font-medium">
                Độ ưu tiên
              </Label>
              <SelectField
                name="priority"
                options={priorityOptions}
                placeholder="Chọn độ ưu tiên"
                formik={formik}
              />
            </div>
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
          </div>

          {/* Row 6: Giá trị mục tiêu & Đơn vị */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="targetValue" className="text-sm font-medium">
                Giá trị mục tiêu
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="targetValue"
                name="targetValue"
                type="number"
                placeholder="0"
                formik={formik}
                label=""
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit" className="text-sm font-medium">
                Đơn vị
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="unit"
                name="unit"
                placeholder="VD: %, VND, số lượng"
                formik={formik}
                label=""
              />
            </div>
          </div>

          {/* Row 7: Ngày bắt đầu & Ngày kết thúc */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium">
                Ngày bắt đầu
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <DatePickerV2Field
                selected={formik.values.startDate || undefined}
                onSelect={date => formik.setFieldValue('startDate', date)}
                placeholder="Chọn ngày bắt đầu"
                hiddenTime
              />
              {formik.errors.startDate && (
                <p className="text-xs text-red-500 mt-1">
                  {formik.errors.startDate}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm font-medium">
                Ngày kết thúc
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <DatePickerV2Field
                selected={formik.values.endDate || undefined}
                onSelect={date => formik.setFieldValue('endDate', date)}
                placeholder="Chọn ngày kết thúc"
                hiddenTime
              />
              {formik.errors.endDate && (
                <p className="text-xs text-red-500 mt-1">
                  {formik.errors.endDate}
                </p>
              )}
            </div>
          </div>

          {/* Row 8: Ghi chú */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">
              Ghi chú
            </Label>
            <TextAreaField
              name="notes"
              placeholder="Nhập ghi chú bổ sung..."
              formik={formik}
              label=""
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleCancel(formik)}
              disabled={isLoading}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !formik.values.name}
              className="bg-blue-600 hover:bg-blue-700 px-6"
            >
              {isLoading
                ? mode === 'edit'
                  ? 'Đang cập nhật...'
                  : 'Đang tạo...'
                : mode === 'edit'
                  ? 'Cập nhật KPI'
                  : 'Tạo KPI'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </NonModalDialog>
  );
};

export default CreateKpiDialog;
