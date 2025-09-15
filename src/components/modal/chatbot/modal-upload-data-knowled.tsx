'use client';
import type { FC } from 'react';
import type { UploadFileToKnowledgeBaseInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { useFormik } from 'formik';
import { useCallback, useId } from 'react';
import { toast } from 'sonner';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputUploadFileField from '@/components/custom-fields/upload/input-upload-file-field';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import {
  FileFolder,
  useUploadFileToKnowledgeBaseMutation,
  useUploadMultipleFilesToKnowledgeBaseMutation,
} from '@/generated/graphql';

type ModalUploadDataKnowledgeProps = IModalDefaultProps & {
  knowledId?: string;
};

const ModalUploadDataKnowledge: FC<ModalUploadDataKnowledgeProps> = ({
  open,
  onClose,
  knowledId,
}) => {
  const formId = useId();
  const [uploadFileKnowledgePath, { loading: loadingUploadFileKnowledgePath }]
    = useUploadFileToKnowledgeBaseMutation();
  const [uploadFileToKnowledgeBase, { loading: loadingUploadFileKnowledge }]
    = useUploadMultipleFilesToKnowledgeBaseMutation();
  const isLoading
    = loadingUploadFileKnowledgePath || loadingUploadFileKnowledge;

  const formik = useFormik<UploadFileToKnowledgeBaseInput>({
    initialValues: {
      configuration: {
        enableAutoOptimization: false,
        autoEmbedding: false,
      },
      file: {
        content: undefined,
        file: undefined,
        fullPath: undefined,
        name: '',
        size: 0,
        type: '',
      },
      knowledgeBaseId: '',
    },
    onSubmit: async ({ file, configuration }, { resetForm }) => {
      if (!knowledId || !file) {
        return;
      }

      const result = await uploadFileKnowledgePath({
        variables: {
          file,
          fileFolder: FileFolder.Attachment,
        },
      });

      uploadFileToKnowledgeBase({
        variables: {
          input: {
            knowledgeBaseId: knowledId,
            files: [
              {
                name: file.name,
                size: file.size,
                type: file.type,
                // fullPath: result.data?.uploadFileToKnowledgeBase?.,
                fullPath: result?.data?.uploadFile?.path ?? '',
              },
            ],
            configuration,
          },
        },
        onCompleted: () => {
          onClose?.();
          resetForm();
          toast.success('Tải dữ liệu thành công');
        },
      });
    },
  });

  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose} disabled={isLoading}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tải dữ liệu vào kho kiến thức</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            onSubmit={formik.handleSubmit}
            className="grid grid-cols-2 gap-5"
          >
            <InputField
              name="configuration.embeddingModel"
              placeholder="Nhập nhúng mô hình"
              label="Nhúng mô hình"
              formik={formik}
              classWapper="col-span-2"
            />

            <InputField
              type="number"
              name="configuration.chunkSize"
              placeholder="Nhập kích thước chunk"
              label="Kích thước chunk"
              formik={formik}
            />

            <InputField
              type="number"
              name="configuration.overlap"
              placeholder="Nhập overlap"
              label="Overlap"
              formik={formik}
            />

            <div className="flex items-center gap-5 col-span-2">
              <CheckboxField
                label="AutoEmbedding"
                name="configuration.autoEmbedding"
                formik={formik}
                value={true}
              />

              <CheckboxField
                label="EnableAutoOptimization"
                name="configuration.enableAutoOptimization"
                formik={formik}
                value={true}
              />
            </div>

            <InputUploadFileField
              nameFile={formik?.values?.file?.name ?? ''}
              label="Dữ liệu"
              placeholder="Chọn file"
              classWapper="col-span-2"
              changeFile={({ fileList }) => {
                const file = fileList?.[0]?.originFileObj;
                formik?.setFieldValue('file', file);
              }}
            />
          </form>
        </DialogBody>

        <DialogControl
          handleClose={handleClose}
          formId={formId}
          isLoading={isLoading}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalUploadDataKnowledge;
