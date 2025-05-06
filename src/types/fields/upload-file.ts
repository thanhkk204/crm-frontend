export type returnCheckFuc = Omit<TCheckFileErrorType, 'checkFuc'>;
export type argumentCheckFuc = { file: File } & returnCheckFuc;

export type TCheckFucReturn = returnCheckFuc | void | Promise<returnCheckFuc | void>;

export type TCheckFuc = (
  obj: argumentCheckFuc
) => TCheckFucReturn;

export type TFileListProps = {
  id: string | number;
  url: string;
  isDel?: boolean;
  originFileObj?: File;
  isApi?: boolean;
  isVideo?: boolean;
};

export type TCheckFileErrorType = {
  values:
    | string[]
    | number
    | {
      unit?: number;
      value: number;
    };
  isMax?: boolean;
  msg: string;
  checkFuc: TCheckFuc;
};

export type TCheckValidateFiles = {
  checkFileError: TCheckFileErrorType[];
  file: File;
  count: number;
  msg?: string;
};

export type THandleRemoveParmas = {
  originListFile: TFileListProps[];
  newListFile: TFileListProps[];
};

export type TChangeFileParmas = {
  fileList: TFileListProps[];
};

export type THandleRemove = (obj: THandleRemoveParmas) => void;

export type TChangeFile = (obj: TChangeFileParmas) => void;

export type THandleAfterRemove = (
  id: TFileListProps['id'],
  handleRemove: () => void
) => void;
