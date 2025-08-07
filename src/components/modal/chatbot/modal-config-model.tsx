import type { AiModel, AiModelCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import SelectScrollChatbotProvider from '@/components/selects-scroll/select-scroll-chatbot-provider';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useCreateAiModelMutation, useUpdateAiModelMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId } from 'react';
import { toast } from 'sonner';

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
    initialValues: {},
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
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm mô hình</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="space-y-5"
            onSubmit={formik?.handleSubmit}
          >
            <InputField
              name="name"
              placeholder="Nhập tên cấu hình"
              label="Tên cấu hình"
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
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalConfigModel;
