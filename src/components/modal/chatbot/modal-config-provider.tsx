import type { AiProvider, AiProviderCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Dialog, DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { useCreateAiProviderMutation, useUpdateAiProviderMutation } from '@/generated/graphql';
import { convertTextareaObjectToJson } from '@/utils/functions';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId } from 'react';
import { toast } from 'sonner';

type ModalConfigProviderProps = {
  onReload?: () => void;
  provider?: AiProvider;
} & IModalDefaultProps;

const ModalConfigProvider: FC<ModalConfigProviderProps> = ({ open, onClose, onReload, provider }) => {
  const formId = useId();
  const [createAiProvider, { loading: loadingCreate }] = useCreateAiProviderMutation();
  const [updateAiProvider, { loading: loadingUpdate }] = useUpdateAiProviderMutation();
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<AiProviderCreateInput>({
    initialValues: {
      name: '',
      credentials: '',
    },
    onSubmit: ({ credentials, name }, { resetForm }) => {
      let newCredentials;
      if (credentials) {
        newCredentials = convertTextareaObjectToJson(credentials);
      }
      if (provider) {
        updateAiProvider({
          variables: {
            updateAiProviderId: provider?.id,
            data: { name, credentials: newCredentials },
          },
          onCompleted: () => {
            onClose?.();
            onReload?.();
            resetForm();
            toast.success('Cập nhật cấu hình nhà cung cấp thành công');
          },
        });
        return;
      }

      createAiProvider({
        variables: { data: { name, credentials: newCredentials } },
        onCompleted: () => {
          onClose?.();
          onReload?.();
          resetForm();
          toast.success('Thêm cấu hình nhà cung cấp thành công');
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
    if (provider && open) {
      formik?.setValues({
        name: provider?.name ?? '',
        credentials: provider?.credentials ?? '{}',
        isEnabled: provider?.isEnabled ?? false,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider, open]);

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

            {
              !provider && (
                <TextAreaField
                  name="credentials"
                  label="Cấu hình"
                  placeholder="Nhập cấu hình"
                  formik={formik}
                  required
                  rows={4}
                />
              )

            }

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
