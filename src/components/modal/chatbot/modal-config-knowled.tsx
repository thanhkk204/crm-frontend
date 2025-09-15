import type { KnowledgeBaseCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { SelectScrollKnowledgeAccessLevel } from '@/components/selects-scroll/select-scroll-knowledge-access-level';
import { SelectScrollKnowledgeDepartment } from '@/components/selects-scroll/select-scroll-knowledge-department';
import { SelectScrollKnowledgeTags } from '@/components/selects-scroll/select-scroll-knowledge-tags';
import { SelectScrollKnowledgeType } from '@/components/selects-scroll/select-scroll-knowledge-type';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import {
  useCreateKnowledgeBaseMutation,
  useGetKnowledgeBaseByIdDetailedQuery,
  useUpdateKnowledgeBaseMutation,
} from '@/generated/graphql';
import { chatbotKnowledgeSchema } from '@/validations/chatbot-knowledge-token-schema';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId } from 'react';
import { toast } from 'sonner';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalConfigKnowledgeProps = {
  onReload?: () => void;
  knowledId?: string;
} & IModalDefaultProps;

const ModalConfigKnowledge: FC<ModalConfigKnowledgeProps> = ({
  open,
  onClose,
  onReload,
  knowledId,
}) => {
  const formId = useId();
  const { data, loading } = useGetKnowledgeBaseByIdDetailedQuery({
    skip: !knowledId,
    variables: {
      id: knowledId,
    },
  });
  const [createKnowledgeBase, { loading: loadingCreate }]
    = useCreateKnowledgeBaseMutation();
  const [updateKnowledgeBase, { loading: loadingUpdate }]
    = useUpdateKnowledgeBaseMutation();
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<KnowledgeBaseCreateInput>({
    initialValues: {
      name: '',
    },
    validationSchema: toFormikValidationSchema(chatbotKnowledgeSchema),
    onSubmit: (values, { resetForm }) => {
      if (knowledId) {
        updateKnowledgeBase({
          variables: {
            updateKnowledgeBaseId: knowledId,
            data: values,
          },
          onCompleted: () => {
            onClose?.();
            onReload?.();
            resetForm();
            toast.success('Cập nhật kho kiến thức thành công');
          },
        });
        return;
      }
      createKnowledgeBase({
        variables: { data: values },
        onCompleted: () => {
          onClose?.();
          onReload?.();
          resetForm();
          toast.success('Thêm mới kho kiến thức thành công');
        },
      });
    },
  });

  const handleClose = useCallback(() => {
    formik?.resetForm();
    onClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  useEffect(() => {
    if (data && open) {
      const currentKnowledgeBase = data?.knowledgeBase;
      formik?.setValues({
        name: currentKnowledgeBase?.name ?? '',
        description: currentKnowledgeBase?.description ?? '',
        type: currentKnowledgeBase?.type,
        accessLevel: currentKnowledgeBase?.accessLevel,
        configuration: currentKnowledgeBase?.configuration ?? '',
        tags: currentKnowledgeBase?.tags ?? [],
        department: currentKnowledgeBase?.department,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent isLoading={knowledId ? loading : false}>
        <DialogHeader>
          <DialogTitle>
            {knowledId ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            kho kiến thức
          </DialogTitle>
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

            <SelectScrollKnowledgeType formik={formik} required />

            <SelectScrollKnowledgeDepartment formik={formik} required />

            <SelectScrollKnowledgeAccessLevel formik={formik} required />

            <SelectScrollKnowledgeTags
              formik={formik}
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
          isUpdateText={!!knowledId}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalConfigKnowledge;
