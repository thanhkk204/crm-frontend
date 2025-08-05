import type { KnowledgeBaseCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { SelectScrollKnowledgeAccessLevel } from '@/components/selects-scroll/select-scroll-knowledge-access-level';
import { SelectScrollKnowledgeDepartment } from '@/components/selects-scroll/select-scroll-knowledge-department';
import { SelectScrollKnowledgeTags } from '@/components/selects-scroll/select-scroll-knowledge-tags';
import { SelectScrollKnowledgeType } from '@/components/selects-scroll/select-scroll-knowledge-type';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useCreateKnowledgeBaseMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useId } from 'react';

type ModalConfigKnowledgeProps = {
  onReload?: () => void;
} & IModalDefaultProps;

const ModalConfigKnowledge: FC<ModalConfigKnowledgeProps> = ({ open, onClose, onReload }) => {
  const formId = useId();
  const [createKnowledgeBase, { loading: loadingCreate }] = useCreateKnowledgeBaseMutation();
  const isLoading = loadingCreate;

  const formik = useFormik<KnowledgeBaseCreateInput>({
    initialValues: {},
    onSubmit: (values, { resetForm }) => {
      createKnowledgeBase({
        variables: { data: values },
        onCompleted: () => {
          onClose?.();
          onReload?.();
          resetForm();
        },
      });
    },
  });

  const handleClose = useCallback(() => {
    formik?.resetForm();
    onClose?.();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm kho kiến thức</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            onSubmit={formik?.handleSubmit}
            className="grid grid-cols-2 gap-5"
          >
            <InputField
              name="name"
              placeholder="Nhập tên kho kiến thức"
              label="Tên kho kiến thức"
              formik={formik}
              required
            />

            <SelectScrollKnowledgeType
              formik={formik}
              required
            />

            <SelectScrollKnowledgeDepartment formik={formik} required />

            <SelectScrollKnowledgeAccessLevel formik={formik} required />

            <SelectScrollKnowledgeTags
              formik={formik}
              required
              classWapper="col-span-2"
            />

            <TextAreaField
              name="configuration"
              label="Cấu hình"
              placeholder="Nhập cấu hình"
              formik={formik}
              rows={3}
            />

            <TextAreaField
              name="description"
              label="Mô tả"
              placeholder="Nhập mô tả"
              formik={formik}
              rows={3}
            />
          </form>
        </DialogBody>

        <DialogControl
          formId={formId}
          handleClose={handleClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalConfigKnowledge;
