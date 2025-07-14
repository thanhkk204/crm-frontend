/* eslint-disable jsx-a11y/click-events-have-key-events */
import type { Lead, LeadCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollCity from '@/components/selects-scroll/select-scoll-city';
import { Dialog, DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { useCreateLeadMutation, useUpdateLeadMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useEffect, useId } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalLeadProps = {
  lead?: Lead;
} & IModalDefaultProps;

const validateLeadSchema = z.object({
  firstName: z.string({
    required_error: 'Họ và tên đệm không được để trống',
  }),
  lastName: z.string({
    required_error: 'Tên không được để trống',
  }),
});

const ModalLead: FC<ModalLeadProps> = ({ open, onClose, lead }) => {
  const [createLead, { loading: loadingCreate }] = useCreateLeadMutation();
  const [updateLead, { loading: loadingUpdate }] = useUpdateLeadMutation();
  const isLoading = loadingCreate || loadingUpdate;
  const formId = useId();

  const formik = useFormik<LeadCreateInput>({
    initialValues: {
      firstName: '',
      lastName: '',
    },
    validationSchema: toFormikValidationSchema(validateLeadSchema),
    onSubmit: (values) => {
      if (lead) {
        updateLead({
          variables: {
            data: values,
            updateLeadId: lead?.id,
          },
          onCompleted: () => {
            onClose?.();
          },
        });
        return;
      }
      createLead({
        variables: {
          data: values,
        },
        onCompleted: () => {
          onClose?.();
        },
      });
    },
  });

  const handleClose = () => {
    onClose?.();
  };

  useEffect(() => {
    if (open && lead) {
      formik?.setValues({
        firstName: lead?.firstName ?? '',
        lastName: lead?.lastName ?? '',
        city: lead?.city,
        emails: lead?.emails ?? '',
        phone: lead?.phone ?? '',
        expectedValue: lead?.expectedValue ?? 0,
        jobTitle: lead?.jobTitle ?? '',
        notes: lead?.notes ?? '',
        source: lead?.source,
        tags: lead?.tags,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lead]);

  return (
    <Dialog open={open} onOpenChange={handleClose} modal={false}>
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
              name="emails"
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

            <SelectField
              name="source"
              options={[]}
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
      {open && (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div
          onClick={onClose}
          data-state={open ? 'open' : 'closed'}
          className="fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        >
        </div>
      )}
    </Dialog>
  );
};

export default ModalLead;
