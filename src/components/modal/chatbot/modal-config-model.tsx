import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import SelectScrollChatbotProvider from '@/components/selects-scroll/select-scroll-chatbot-provider';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useCreateAiModelMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useId } from 'react';

type ModalConfigProviderProps = {
  onReload?: () => void;
} & IModalDefaultProps;

const ModalConfigModel: FC<ModalConfigProviderProps> = ({ open, onClose, onReload }) => {
  const formId = useId();
  const [createAiModel, { loading: loadingCreate }] = useCreateAiModelMutation();
  const isLoading = loadingCreate;

  const formik = useFormik({
    initialValues: {},
    onSubmit: (values) => {
      createAiModel({
        variables: { data: values },
        onCompleted: () => {
          onClose?.();
          onReload?.();
        },
      });
    },
  });

  const handleClose = useCallback(() => {
    onClose?.();
    formik?.resetForm();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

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
