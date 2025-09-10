import type { AiProvider, AiProviderCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputPasswordField from '@/components/custom-fields/text-field/input-password-field';
import SelectScrollProviderType from '@/components/selects-scroll/select-scoll-provider-type';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import {
  AiProviderProviderTypeEnum,
  useAutoFetchAndSaveModelsMutation,
  useCreateAiProviderMutation,
  useUpdateAiProviderMutation,
} from '@/generated/graphql';
import { chatbotProviderSchema } from '@/validations/chatbot-provider-token-schema';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId } from 'react';
import { toast } from 'sonner';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalConfigProviderProps = {
  onReload?: () => void;
  provider?: AiProvider;
} & IModalDefaultProps;

const ModalConfigProvider: FC<ModalConfigProviderProps> = ({
  open,
  onClose,
  onReload,
  provider,
}) => {
  const formId = useId();
  const [autoFetchAndSaveModels] = useAutoFetchAndSaveModelsMutation();
  const [createAiProvider, { loading: loadingCreate }]
    = useCreateAiProviderMutation();
  const [updateAiProvider, { loading: loadingUpdate }]
    = useUpdateAiProviderMutation();
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<AiProviderCreateInput>({
    initialValues: {
      name: '',
      credentials: '',
      isEnabled: false,
      providerType: AiProviderProviderTypeEnum.OPENAI,
    },
    validationSchema: toFormikValidationSchema(
      provider
        ? chatbotProviderSchema.omit({ credentials: true })
        : chatbotProviderSchema,
    ),
    onSubmit: (values, { resetForm }) => {
      if (provider) {
        updateAiProvider({
          variables: {
            updateAiProviderId: provider?.id,
            data: values,
          },
          onCompleted: () => {
            onClose?.();
            onReload?.();
            resetForm();
            autoFetchAndSaveModels({
              variables: {
                providerId: provider?.id,
              },
            });
            toast.success('Cập nhật cấu hình nhà cung cấp thành công');
          },
        });
        return;
      }

      createAiProvider({
        variables: { data: values },
        onCompleted: (data) => {
          const providerId = data?.createAiProvider?.id;
          onClose?.();
          onReload?.();
          resetForm();
          if (providerId) {
            autoFetchAndSaveModels({
              variables: {
                providerId,
              },
            });
          }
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
        credentials: provider?.credentials ?? {},
        isEnabled: provider?.isEnabled ?? false,
        providerType:
          provider?.providerType ?? AiProviderProviderTypeEnum.OPENAI,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {provider ? 'Chỉnh sửa' : 'Thêm'}
            {' '}
            cấu hình nhà cung cấp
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
              placeholder="Nhập tên cấu hình"
              label="Tên cấu hình"
              formik={formik}
              required
            />

            <SelectScrollProviderType
              name="providerType"
              placeholder="Chọn loại cấu hình"
              label="Loại cấu hình"
              formik={formik}
              required
              hiddenClearable
              hiddenInput
            />

            <InputPasswordField
              name="credentials.apiKey"
              placeholder="Nhập apikey"
              label="Apikey"
              formik={formik}
              required
            />

            <InputField
              name="credentials.baseUrl"
              placeholder="Nhập đường dẫn"
              label="Đường dẫn"
              formik={formik}
              required
            />

            <InputField
              name="credentials.organization"
              placeholder="Nhập tổ chức"
              label="Tổ chức"
              formik={formik}
            />

            <SwitchField
              name="isEnabled"
              checked={!!formik?.values?.isEnabled}
              onCheckedChange={checked =>
                formik?.setFieldValue('isEnabled', checked)}
              labelProps={{
                onClick: () =>
                  formik?.setFieldValue(
                    'isEnabled',
                    !formik?.values?.isEnabled,
                  ),
              }}
              label="Trạng thái"
              position="right"
            />
          </form>
        </DialogBody>

        <DialogControl
          formId={formId}
          handleClose={handleClose}
          isLoading={isLoading}
          isUpdateText={!!provider}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalConfigProvider;
