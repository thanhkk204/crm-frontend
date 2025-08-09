import { useDisclosure } from '@/hooks/client/use-disclosure';

export const useCustomerModals = () => {
  const customerModal = useDisclosure();
  const tierModal = useDisclosure();

  return {
    customerModal: {
      isOpen: customerModal.isOpen,
      onOpen: customerModal.onOpen,
      onClose: customerModal.onClose,
    },
    tierModal: {
      isOpen: tierModal.isOpen,
      onOpen: tierModal.onOpen,
      onClose: tierModal.onClose,
    },
  };
};
