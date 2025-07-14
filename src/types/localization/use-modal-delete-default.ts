import type { IModalConfirm } from '../modal';

export type IUseModalDeleteDefault<Data> = {
  onSuccess?: (data: Data) => void;
} & IModalConfirm;
