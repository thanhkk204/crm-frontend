'use client';
import type { TChangeFile, TCheckFileErrorType } from '@/types/fields';
import type { IUseUploadField } from '@/types/hooks';
import type {
  ChangeEventHandler,
  FC,
} from 'react';
import { useUploadField } from '@/hooks/client/use-upload-field';
import { renderImageCheckFileError } from '@/utils/clients/validate-file';
import { Camera } from 'lucide-react';
import {
  useCallback,
  useId,
  useMemo,
} from 'react';
import ImageCustom from '../ui/image-custom';

type AvatarUploadFieldProps = {
  unitSize?: number;
  valueSize?: number;
} & Pick<IUseUploadField, 'changeFile' | 'isDisabled' | 'fileList'>;

const AvatarUploadField: FC<AvatarUploadFieldProps> = ({
  unitSize,
  valueSize,
  isDisabled,
  fileList,
  changeFile,
}) => {
  const id = useId();
  const checkFileErrorMemo = useMemo(() => {
    const valuesFile: TCheckFileErrorType['values'] | undefined
      = unitSize && valueSize !== undefined
        ? { value: valueSize, unit: unitSize }
        : valueSize;
    return renderImageCheckFileError(valuesFile);
  }, [valueSize, unitSize]);

  const changeFileUpload: TChangeFile = useCallback(
    ({ fileList: newFileList }) => {
      changeFile?.({ fileList: newFileList });
    },
    [changeFile],
  );

  const { validateFile } = useUploadField({
    fileList: fileList ?? [],
    checkFileError: checkFileErrorMemo,
    changeFile: changeFileUpload,
    isDisabled,
    maxFile: 2,
  });

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      if (isDisabled) {
        return;
      }
      const files = e.target.files;
      if (!files || !e.target) {
        return;
      }
      validateFile(files, e.target);
    },
    [isDisabled, validateFile],
  );
  const length = fileList?.length;
  const currentFile = fileList?.[length - 1];
  const isLocal = !!currentFile?.originFileObj;

  return (
    <div className="size-36 rounded-full shadow-md relative overflow-hidden border group">
      <label
        htmlFor={id}
        className="bg-gray-400/15 cursor-pointer text-primary text-3xl absolute inset-0 z-[5] transition-all duration-200 flex justify-center items-center invisible opacity-0 group-hover:opacity-100 group-hover:visible"
      >
        <Camera size={40} className="text-primary/80" />
      </label>

      <ImageCustom
        className="z-[2] absolute w-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 object-cover"
        src={currentFile?.url}
        key={currentFile?.id}
        alt="avatar"
        isLocal={isLocal}
        width={100}
        height={100}
      />

      <input id={id} type="file" className="hidden" onChange={handleChange} />
    </div>
  );
};

export default AvatarUploadField;
