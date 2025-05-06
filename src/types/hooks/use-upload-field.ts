import type {
  TChangeFile,
  TCheckFileErrorType,
  TFileListProps,
  THandleAfterRemove,
  THandleRemove,
} from '../fields';

export type IUseUploadField = {
  fileList: TFileListProps[];
  maxFile?: number;
  checkFileError: TCheckFileErrorType[];
  changeFile?: TChangeFile;
  isDisabled?: boolean;
  handleRemove?: THandleRemove;
  handleAfterRemove?: THandleAfterRemove;
};

export type IUseUploadFieldReturn = {
  validateFile: (files: FileList, input: HTMLInputElement) => Promise<void>;
  handleRemoveItem: (id: TFileListProps['id']) => void;
  handleAfterRemove: (id: TFileListProps['id']) => void;
};
