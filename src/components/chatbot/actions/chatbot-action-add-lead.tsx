'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import ModalLead from '@/components/modal/sales-activities/modal-lead';
import { useDisclosure } from '@/hooks/client/use-disclosure';

const ChatbotActionAddLead = () => {
  const { isOpen, onClose, onOpen } = useDisclosure(false);
  return (
    <>
      <BadgeUrgent
        color="purple"
        className="cursor-pointer h-8 flex items-center justify-center"
        onClick={onOpen}
        rounded="sm"
      >
        Tạo nhanh lead
      </BadgeUrgent>
      <ModalLead open={isOpen} onClose={onClose} />
    </>
  );
};

export default ChatbotActionAddLead;
