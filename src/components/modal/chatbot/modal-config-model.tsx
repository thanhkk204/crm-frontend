import type { AiModel, AiModelCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import SelectScrollChatbotProvider from '@/components/selects-scroll/select-scroll-chatbot-provider';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useCreateAiModelMutation, useUpdateAiModelMutation } from '@/generated/graphql';
import { chatbotModelSchema } from '@/validations/chatbot-model-token-schema';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId } from 'react';
import { toast } from 'sonner';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalConfigProviderProps = {
  onReload?: () => void;
  model?: AiModel;
} & IModalDefaultProps;

const ModalConfigModel: FC<ModalConfigProviderProps> = ({ open, onClose, onReload, model }) => {
  const formId = useId();
  const [createAiModel, { loading: loadingCreate }] = useCreateAiModelMutation();
  const [updateAiModel, { loading: loadingUpdate }] = useUpdateAiModelMutation();
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<AiModelCreateInput>({
    initialValues: {
      name: '',
      provider: '',
      capabilities: undefined,
      maxTokens: 0,
    },
    validationSchema: toFormikValidationSchema(chatbotModelSchema),
    onSubmit: (values, { resetForm }) => {
      if (model) {
        updateAiModel({
          variables: {
            data: values,
            updateAiModelId: model?.id,
          },
          onCompleted: () => {
            onClose?.();
            onReload?.();
            resetForm();
            toast.success('Thêm mới mô hình thành công');
          },
        });
        return;
      }

      createAiModel({
        variables: { data: values },
        onCompleted: () => {
          onClose?.();
          onReload?.();
          resetForm();
          toast.success('Thêm mới mô hình thành công');
        },
      });
    },
  });

  const handleClose = useCallback(() => {
    onClose?.();
    formik?.resetForm();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  useEffect(() => {
    if (model && open) {
      formik?.setValues({
        name: model?.name ?? '',
        provider: model?.provider?.id ?? '',
        capabilities: model?.capabilities ?? {},
        maxTokens: model?.maxTokens ?? 0,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {model ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            mô hình
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="space-y-5"
            onSubmit={formik?.handleSubmit}
          >
            <InputField
              name="name"
              placeholder="Nhập tên mô hình"
              label="Tên mô hình"
              formik={formik}
              required
            />

            <SelectScrollChatbotProvider
              required
              formik={formik}
            />
          </form>
        </DialogBody>

        <DialogControl
          formId={formId}
          handleClose={handleClose}
          isLoading={isLoading}
          isUpdateText={!!model}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalConfigModel;
