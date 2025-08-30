'use client';
import type {
  TChangeFile,
  TCheckFileErrorType,
  TFileListProps,
} from '@/types/fields';
import type { ChangeEventHandler, FC } from 'react';
import type { ImageUploadFieldProps } from '../image-upload-field';
import type { InputFieldProps } from '../text-field/input-field';
import { useUploadField } from '@/hooks/client/use-upload-field';
import { renderFileCheckFileError } from '@/utils/clients/validate-file';
import { useCallback, useMemo, useRef } from 'react';
import { InputField } from '../text-field/input-field';

type InputUploadFileFieldProps = {
  nameFile?: string;
} & Omit<InputFieldProps, 'formik'> &
Pick<
  ImageUploadFieldProps,
    'unitSize' | 'valueSize' | 'changeFile' | 'handleAfterRemove' | 'disabled'
>;

const InputUploadFileField: FC<InputUploadFileFieldProps> = ({
  name,
  ref,
  unitSize,
  valueSize,
  changeFile,
  handleAfterRemove,
  disabled,
  nameFile,
  ...props
}) => {
  const refInput = useRef<HTMLInputElement>(null);

  const checkFileErrorMemo = useMemo(() => {
    const valuesFile: TCheckFileErrorType['values'] | undefined
      = unitSize && valueSize !== undefined
        ? { value: valueSize, unit: unitSize }
        : valueSize;
    return renderFileCheckFileError(valuesFile);
  }, [valueSize, unitSize]);

  const changeFileUpload: TChangeFile = useCallback(
    ({ fileList: newFileList }) => {
      changeFile?.({ fileList: newFileList });
    },
    [changeFile],
  );

  const fileList = useMemo((): TFileListProps[] => {
    return nameFile ? [{ id: nameFile, url: nameFile }] : [];
  }, [nameFile]);

  const { validateFile } = useUploadField({
    fileList,
    checkFileError: checkFileErrorMemo,
    changeFile: changeFileUpload,
    isDisabled: disabled,
    maxFile: 2,
  });

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      if (disabled) {
        return;
      }
      const files = e.target.files;
      if (!files || !e.target) {
        return;
      }
      validateFile(files, e.target);
    },
    [validateFile, disabled],
  );

  return (
    <>
      <InputField
        readOnly
        name={name}
        value={nameFile}
        onClick={() => {
          if (refInput) {
            refInput?.current?.click();
          }
        }}
        onChange={() => {}}
        {...props}
      />
      <input
        ref={refInput}
        type="file"
        className="hidden"
        onChange={handleChange}
      />
    </>
  );
};

export default InputUploadFileField;
