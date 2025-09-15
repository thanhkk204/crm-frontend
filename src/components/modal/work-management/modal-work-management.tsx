import type { FC } from 'react';
import type { ZodError } from 'zod';
import type { CreateTaskInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { useFormik } from 'formik';
import { useEffect, useId, useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollCustomer from '@/components/selects-scroll/select-scroll-customer';
import SelectScrollLead from '@/components/selects-scroll/select-scroll-lead';
import SelectScrollMembers from '@/components/selects-scroll/select-scroll-members';
import SelectScrollOrder from '@/components/selects-scroll/select-scroll-order';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Steps } from '@/components/ui/steps';
import { optionsTaskPriority, optionsTaskType } from '@/configs/options/task';
import {
  TaskType,
  TaskTypeEnum,
  useCreateTaskMutation,
} from '@/generated/graphql';
import { useUpdateOneTask } from '@/services/client/object/use-update-one-task';

type ModalWorkManagementProps = {
  reset?: () => void;
  data?: any;
} & IModalDefaultProps;

const validateSchemaTaskStep1 = z.object({
  title: z.string().min(1, {
    message: 'Vui lòng nhập tên công việc',
  }),
  body: z.string().min(1, {
    message: 'Vui lòng nhập mô tả',
  }),
});

const validateSchemaTaskStep2 = z.object({
  type: z.string().min(1, {
    message: 'Vui lòng chọn loại',
  }),
  assigneeId: z.string().min(1, { message: 'Vui lòng chọn người phụ trách' }),
  modelId: z.string().min(1, {
    message: 'Vui lòng chọn',
  }),
});

const arrSchema = [validateSchemaTaskStep1, validateSchemaTaskStep2];

function zodErrorToFormik<T>(error: ZodError<T>) {
  const errors: Record<string, string> = {};
  error.issues.forEach((issue) => {
    if (issue.path.length > 0) {
      const field = issue.path.join('.');
      errors[field] = issue.message;
    }
  });
  return errors;
}

const initialTouched = {
  title: true,
  body: true,
  type: true,
  assigneeId: true,
  modelId: true,
};

const ModalWorkManagement: FC<ModalWorkManagementProps> = ({
  open,
  onClose,
  reset,
  data,
}) => {
  const formId = useId();
  const isUpdate = !!data;
  const [createTask, { loading: loadingCreate }] = useCreateTaskMutation();
  const { handleUpdateRecord, loading: loadingUpdate } = useUpdateOneTask();
  const [currentStep, setCurrentStep] = useState(0);
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<CreateTaskInput>({
    initialValues: {
      title: '',
      assigneeId: '',
      body: '',
      type: TaskType.LEAD,
      modelId: '',
    },
    initialTouched,
    onSubmit: (values, { resetForm }) => {
      const callBack = () => {
        resetForm();
        onClose?.();
        reset?.();
        setCurrentStep(0);
      };

      if (isUpdate) {
        handleUpdateRecord(data?.id, values, () => {
          toast.success('Chỉnh sửa công việc thành công');
          callBack();
        });
        return;
      }

      createTask({
        variables: {
          input: values,
        },
        onCompleted: () => {
          toast.success('Thêm công việc thành công');
          callBack();
        },
      });
    },
  });

  const handleClose = () => {
    onClose?.();
    setCurrentStep(0);
    formik?.resetForm();
  };

  const steps = [
    { title: 'Thông tin cơ bản' },
    { title: 'Liên kết & Phân công' },
    { title: 'Ghi chú & Hoàn tất' },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const schema = arrSchema?.[currentStep];
      const validate = schema?.safeParse(formik?.values);
      if (schema && !!validate?.error) {
        formik?.setErrors(zodErrorToFormik(validate?.error as any));
        return;
      }

      if (validate?.success) {
        setCurrentStep(currentStep + 1);
      }
    } else {
      formik.submitForm();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    if (data && open) {
      formik?.setValues({
        body: data?.body ?? '',
        title: data?.title ?? '',
        dueAt: data?.dueAt ?? '',
        note: data?.note ?? '',
        priority: data?.priority,
        status: data?.status,
        type: data?.type,
        assigneeId: '',
        modelId: data?.modelId ?? '',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, open]);

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <InputField
              label="Tiêu đề"
              placeholder="Nhập tiêu đề công việc (tối đa 100 ký tự)"
              required
              name="title"
              formik={formik}
            />

            <TextAreaField
              label="Mô tả"
              placeholder="Nhập mô tả chi tiết công việc (tối đa 1000 ký tự)"
              name="body"
              required
              formik={formik}
            />

            <DatePickerV2Field
              label="Ngày đến hạn"
              placeholder="Chọn ngày đến hạn"
              selected={
                formik?.values?.dueAt
                  ? new Date(formik?.values?.dueAt)
                  : undefined
              }
              onSelect={(date) => {
                formik.setFieldValue('dueAt', date);
              }}
            />

            <SelectField
              name="priority"
              label="Ưu tiên"
              placeholder="Chọn ưu tiên"
              options={optionsTaskPriority}
              formik={formik}
            />
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <SelectField
              options={optionsTaskType}
              label="Loại"
              placeholder="Chọn loại"
              name="type"
              required
              formik={formik}
              onChangeSelected={() => {
                formik.setFieldValue('modelId', '');
              }}
            />

            {(formik?.values as any)?.type === TaskTypeEnum?.LEAD && (
              <SelectScrollLead name="modelId" required formik={formik} />
            )}

            {(formik?.values as any)?.type === TaskTypeEnum?.ORDER && (
              <SelectScrollOrder name="modelId" required formik={formik} />
            )}

            {(formik?.values as any)?.type === TaskTypeEnum?.CUSTOMER && (
              <SelectScrollCustomer name="modelId" required formik={formik} />
            )}

            {(formik?.values as any)?.type === TaskTypeEnum?.ORDER && (
              <SelectScrollOrder
                name="modelId"
                required
                formik={formik}
              />
            )}

            {(formik?.values as any)?.type === TaskTypeEnum?.CUSTOMER && (
              <SelectScrollCustomer
                name="modelId"
                required
                formik={formik}
              />
            )}

            <SelectScrollMembers
              name="assigneeId"
              label="Người phụ trách"
              placeholder="Chọn người phụ trách"
              required
              formik={formik}
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <TextAreaField
              name="note"
              label="Ghi chú nội bộ"
              placeholder="Nhập ghi chú nội bộ"
              rows={4}
              formik={formik}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent onInteractOutside={e => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>
            {isUpdate ? 'Chỉnh sửa' : 'Tạo'}
            {' '}
            công việc
          </DialogTitle>

          <div className="!mt-6">
            <Steps steps={steps} currentStep={currentStep} />
          </div>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="space-y-5"
            onSubmit={formik.handleSubmit}
          >
            {renderStepContent()}
          </form>
        </DialogBody>

        <DialogFooter className="flex items-center justify-between gap-2">
          <div>
            {currentStep > 0 && (
              <Button type="button" variant="outline" onClick={handlePrevious}>
                ← Trước
              </Button>
            )}
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Hủy
            </Button>

            <Button variant="default" onClick={handleNext} disabled={isLoading}>
              {currentStep === steps.length - 1 ? 'Hoàn tất' : 'Tiếp →'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalWorkManagement;
