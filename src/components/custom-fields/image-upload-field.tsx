'use client';
import type { TCheckFileErrorType, TFileListProps } from '@/types/fields';
import type { IUseUploadField } from '@/types/hooks';
import type { ChangeEventHandler, FC, ReactNode } from 'react';
import { useUploadField } from '@/hooks/client/use-upload-field';
import { renderImageCheckFileError } from '@/utils/clients/validate-file';
import { cn } from '@/utils/cn';
import { IconPhotoUp, IconTrash, IconUpload } from '@tabler/icons-react';
import { useCallback, useId, useMemo } from 'react';
import { Button } from '../shadcn-ui/button';
import ImageCustom from '../ui/image-custom';

export type ImageUploadFieldProps = Pick<
  IUseUploadField,
  'changeFile' | 'handleAfterRemove'
> & {
  thumbnailUrl?: string;
  accept?: string;
  imageSupport?: ReactNode;
  onChange?: (file: File | null) => void;
  disabled?: boolean;
  unitSize?: number;
  valueSize?: number;
  isLocal?: boolean;
};

const ImageUploadField: FC<ImageUploadFieldProps> = ({
  thumbnailUrl,
  accept = 'image/jpeg, image/png, image/gif',
  imageSupport = 'We support your square PNGs, JPEGs and GIFs under 10MB',
  disabled,
  changeFile,
  handleAfterRemove,
  unitSize,
  valueSize,
  isLocal,
}) => {
  const id = useId();

  const checkFileErrorMemo = useMemo(() => {
    const valuesFile: TCheckFileErrorType['values'] | undefined
      = unitSize && valueSize !== undefined
        ? { value: valueSize, unit: unitSize }
        : valueSize;
    return renderImageCheckFileError(valuesFile);
  }, [valueSize, unitSize]);

  const fileList = useMemo((): TFileListProps[] => {
    return thumbnailUrl ? [{ id: thumbnailUrl, url: thumbnailUrl }] : [];
  }, [thumbnailUrl]);

  const { validateFile } = useUploadField({
    checkFileError: checkFileErrorMemo,
    fileList,
    maxFile: 2,
    isDisabled: disabled,
    changeFile,
    handleAfterRemove,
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
    <div className="flex gap-4">
      <label
        htmlFor={id}
        className={cn(
          'rounded-sm overflow-hidden size-[66px] bg-0000000a border-silver-gray border cursor-pointer flex-shrink-0 text-b3b3b3',
          !thumbnailUrl
          && 'flex items-center justify-center hover:bg-00000014 transition-colors duration-200',
        )}
      >
        {thumbnailUrl
          ? (
              <ImageCustom
                isLocal={isLocal}
                src={thumbnailUrl ?? ''}
                quality={100}
                priority
                alt="thumbnail"
                width={66}
                height={66}
              />
            )
          : (
              <IconPhotoUp />
            )}
      </label>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <label htmlFor={id} className="cursor-pointer">
              <IconUpload />
              Upload
            </label>
          </Button>
          <Button variant="outline" size="sm" disabled={!thumbnailUrl}>
            <IconTrash />
            Remove
          </Button>
        </div>
        <p className="text-xs text-gray-500">{imageSupport}</p>
      </div>
      <input
        type="file"
        id={id}
        className="hidden"
        accept={accept}
        onChange={handleChange}
      />
    </div>
  );
};

export default ImageUploadField;
