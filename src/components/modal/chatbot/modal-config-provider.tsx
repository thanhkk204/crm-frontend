import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Dialog, DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { useCreateAiProviderMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useId } from 'react';

type ModalConfigProviderProps = {
  onReload?: () => void;
} & IModalDefaultProps;

const ModalConfigProvider: FC<ModalConfigProviderProps> = ({ open, onClose, onReload }) => {
  const formId = useId();
  const [createAiProvider, { loading: loadingCreate }] = useCreateAiProviderMutation();
  const isLoading = loadingCreate;

  const formik = useFormik({
    initialValues: {},
    onSubmit: (values) => {
      createAiProvider({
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
  }, [onClose]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm cấu hình nhà cung cấp</DialogTitle>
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

            <TextAreaField
              name="credentials"
              label="Cấu hình"
              placeholder="Nhập cấu hình"
              formik={formik}
              required
              rows={4}
            />

            <SwitchField
              name="isEnabled"
              formik={formik}
              label="Trạng thái"
              position="right"
            />
          </form>
        </DialogBody>

        <DialogControl
          formId={formId}
          handleClose={handleClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ModalConfigProvider;
