'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import ModalWorkManagement from '@/components/modal/work-management/modal-work-management';
import { useDisclosure } from '@/hooks/client/use-disclosure';

const ChatbotActionAddTask = () => {
  const { isOpen, onClose, onOpen } = useDisclosure(false);
  return (
    <>
      <BadgeUrgent
        color="orange"
        className="cursor-pointer h-8 flex items-center justify-center"
        onClick={onOpen}
        rounded="sm"
      >
        Tạo nhanh task
      </BadgeUrgent>
      <ModalWorkManagement open={isOpen} onClose={onClose} />
    </>
  );
};

export default ChatbotActionAddTask;
