import type { CreateOneLeadReq, Lead, LeadUpdateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollCity from '@/components/selects-scroll/select-scoll-city';
import SelectSourceLead from '@/components/selects-scroll/select-scoll-source-lead';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useCreateOneLeadMutation, useUpdateLeadMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useEffect, useId } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalLeadProps = {
  lead?: Lead;
  reload?: () => void;
} & IModalDefaultProps;

const validateLeadSchema = z.object({
  firstName: z.string({
    required_error: 'Họ và tên đệm không được để trống',
  }),
  lastName: z.string({
    required_error: 'Tên không được để trống',
  }),
});

const ModalLead: FC<ModalLeadProps> = ({ open, onClose, lead, reload }) => {
  const [createLead, { loading: loadingCreate }] = useCreateOneLeadMutation();
  const [updateLead, { loading: loadingUpdate }] = useUpdateLeadMutation();
  const isLoading = loadingCreate || loadingUpdate;
  const formId = useId();

  const formik = useFormik<CreateOneLeadReq>({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
    },
    validationSchema: toFormikValidationSchema(validateLeadSchema),
    onSubmit: (values, { resetForm }) => {
      if (lead) {
        // Cast values to LeadUpdateInput since the enum values are compatible
        // The main difference is LeadSource vs LeadSourceEnum and LeadStatus vs LeadStatusEnum
        // but they have the same string values
        updateLead({
          variables: {
            data: values as LeadUpdateInput,
            updateLeadId: lead?.id,
          },
          onCompleted: () => {
            onClose?.();
            reload?.();
          },
        });
        return;
      }
      createLead({
        variables: {
          createOneLeadArgs: values,
        },
        onCompleted: () => {
          onClose?.();
          reload?.();
          resetForm();
        },
      });
    },
  });

  const handleClose = () => {
    onClose?.();
    !lead && formik?.resetForm();
  };

  useEffect(() => {
    if (open && lead) {
      formik?.setValues({
        firstName: lead?.firstName ?? '',
        lastName: lead?.lastName ?? '',
        email: lead?.email ?? '',
        phone: lead?.phone ?? '',
        expectedValue: lead?.expectedValue ?? 0,
        jobTitle: lead?.jobTitle ?? '',
        notes: lead?.notes ?? '',
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lead]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {lead ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            lead
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            onSubmit={formik.handleSubmit}
            id={formId}
            className="grid grid-cols-2 gap-5"
          >
            <InputField
              name="firstName"
              placeholder="Nhập họ và tên đệm"
              formik={formik}
              label="Họ và tên đệm"
              required
            />
            <InputField
              name="lastName"
              placeholder="Nhập tên"
              formik={formik}
              label="Tên"
              required
            />
            <InputField
              name="email"
              placeholder="Nhập email"
              formik={formik}
              label="Email"
            />
            <InputField
              name="phone"
              placeholder="Nhập số điện thoại"
              formik={formik}
              label="Số điện thoại"
            />

            <InputField
              name="jobTitle"
              placeholder="Nhập tên công việc"
              formik={formik}
              label="Tên công việc"
            />

            <SelectScrollCity
              name="city"
              placeholder="Nhập khu vực"
              formik={formik}
              label="Khu vực"
            />

            <SelectSourceLead
              name="source"
              formik={formik}
              label="Nguồn"
              placeholder="Chọn nguồn"
            />

            <InputField
              name="expectedValue"
              label="Giá trị dự kiến"
              placeholder="0"
              formik={formik}
              type="number"
            />

            <SelectField
              formik={formik}
              options={[]}
              label="Phân công"
              name="assigneeId"
              placeholder="Chọn phân công"
            />

            <InputField
              name="tags"
              label="Từ khóa"
              placeholder="Nhập từ khóa"
              formik={formik}
            />

            <TextAreaField
              name="notes"
              formik={formik}
              placeholder="Nhập ghi chú"
              classWapper="col-span-2"
              label="Ghi chú"
            />
          </form>
        </DialogBody>

        <DialogControl
          handleClose={handleClose}
          formId={formId}
          isLoading={isLoading}
          isUpdateText={!!lead}
        />
      </DialogContent>
    </NonModalDialog>

  );
};

export default ModalLead;
