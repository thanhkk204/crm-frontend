import type { FC } from 'react';
import type { AgentConfigInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId } from 'react';
import { toast } from 'sonner';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollModels from '@/components/selects-scroll/select-scroll-models';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import {
  useCreateAgentMutation,
  useGetAgentQuery,
  useUpdateAgentMutation,
} from '@/generated/graphql';
import { parseJson } from '@/utils/parse-json';
import { chatbotAgentSchema } from '@/validations/chatbot-agent-token-schema';
import { SelectScrollKnowledge } from '../../selects-scroll/select-scroll-knowledge';

type ModalChatbotAgentProps = {
  agentId?: string;
  reload?: () => void;
} & IModalDefaultProps;

const ModalChatbotAgent: FC<ModalChatbotAgentProps> = ({
  open,
  onClose,
  agentId,
  reload,
}) => {
  const formId = useId();
  const { data, loading } = useGetAgentQuery({
    skip: !agentId,
    variables: { agentId: agentId ?? '' },
  });
  const [createAgent, { loading: loadingCreate }] = useCreateAgentMutation();
  const [updateAgent, { loading: loadingUpdate }] = useUpdateAgentMutation();
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<AgentConfigInput>({
    initialValues: {
      name: '',
      aiModelId: '',
      creativity: 0,
      maxTokens: 0,
      systemPrompt: '',
      knowledgeBaseIds: [],
    },
    onSubmit: (values, { resetForm }) => {
      if (agentId) {
        updateAgent({
          variables: {
            agentId,
            updates: values,
          },
          onCompleted: () => {
            onClose?.();
            resetForm();
            reload?.();
            toast.success('Chỉnh sửa agent thành công');
          },
        });
        return;
      }
      createAgent({
        variables: {
          config: values,
        },
        onCompleted: () => {
          onClose?.();
          resetForm();
          reload?.();
          toast.success('Tạo agent thành công');
        },
      });
    },
    validationSchema: toFormikValidationSchema(chatbotAgentSchema),
  });

  const handleClose = useCallback(() => {
    onClose?.();
    formik?.resetForm();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  useEffect(() => {
    if (data && open) {
      const current = data?.getAgent;
      formik?.setValues({
        name: current?.name ?? '',
        aiModelId: current?.aiModel?.id,
        creativity: current?.creativity,
        maxTokens: current?.maxTokens,
        description: current?.description ?? '',
        systemPrompt: current?.systemPrompt ?? '',
        enableFunctionCalling: current?.enableFunctionCalling ?? false,
        enableInternet: current?.enableInternet ?? false,
        enableRAG: current?.enableRAG ?? false,
        knowledgeBaseIds:
          parseJson(
            (parseJson(current?.metadata as any) as any)?.knowledgeBaseIds,
          ) || [],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent isLoading={agentId ? loading : false}>
        <DialogHeader>
          <DialogTitle>
            {agentId ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            agent
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            onSubmit={formik.handleSubmit}
            className="space-y-5"
          >
            <InputField
              name="name"
              placeholder="Nhập tên agent"
              label="Tên agent"
              required
              formik={formik}
            />

            <SelectScrollModels
              name="aiModelId"
              label="Mô hình AI"
              placeholder="Chọn mô hình AI"
              formik={formik}
              required
            />

            <SelectScrollKnowledge formik={formik} isMulti />

            <InputField
              type="number"
              name="creativity"
              placeholder="Nhập độ sáng tạo"
              label="Độ sáng tạo"
              required
              formik={formik}
            />

            <InputField
              type="number"
              name="maxTokens"
              placeholder="Nhập số lượng tokens"
              label="Số lượng tokens"
              required
              formik={formik}
            />

            <div className="flex items-center gap-3">
              <CheckboxField
                label="RAG"
                name="enableRAG"
                value={true}
                formik={formik}
              />
              <CheckboxField
                label="Truy cập internet"
                name="enableInternet"
                value={true}
                formik={formik}
              />
              <CheckboxField
                label="Function call"
                name="enableFunctionCalling"
                value={true}
                formik={formik}
              />
            </div>

            <TextAreaField
              name="systemPrompt"
              placeholder="Nhập prompt"
              label="Prompt"
              required
              formik={formik}
            />

            <TextAreaField
              name="description"
              placeholder="Nhập mô tả"
              label="Mô tả"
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

export default ModalChatbotAgent;
