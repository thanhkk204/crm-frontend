import type { ModalConfirmProps } from '@/components/modal/confirm/modal-confirm';

export type IModalConfirm = {} & Pick<
  ModalConfirmProps,
  'body' | 'title' | 'onCancel' | 'onSubmit'
>;

export type IModalConfirmValue = {
  showConfirmModal: (config: IModalConfirm) => void;
};
