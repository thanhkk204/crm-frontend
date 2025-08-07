'use client';
import type { IModalConfirm, IModalConfirmValue } from '@/types/modal';
import type {
  FC,
  PropsWithChildren,
} from 'react';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import dynamic from 'next/dynamic';
import {
  createContext,
  use,
  useCallback,
  useMemo,
  useState,
} from 'react';

const ModalConfirm = dynamic(
  () => import('@/components/modal/confirm/modal-confirm'),
  { ssr: false },
);

const ConfirmModal = createContext<IModalConfirmValue>({
  showConfirmModal: () => {},
});

const ConfirmModalProvider: FC<PropsWithChildren> = ({ children }) => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  const [modalConfig, setModalConfig] = useState<IModalConfirm | undefined>();

  const showConfirmModal = useCallback(
    (config: IModalConfirm) => {
      setModalConfig(config);
      onOpen();
    },
    [onOpen],
  );

  const values = useMemo(() => {
    return {
      showConfirmModal,
    };
  }, [showConfirmModal]);

  return (
    <ConfirmModal value={values}>
      {children}
      <ModalConfirm
        open={isOpen}
        onClose={onClose}
        title={modalConfig?.title}
        body={modalConfig?.body}
        onCancel={modalConfig?.onCancel}
        onSubmit={modalConfig?.onSubmit}
      />
    </ConfirmModal>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useConfirmModal = () => use(ConfirmModal);

export default ConfirmModalProvider;
