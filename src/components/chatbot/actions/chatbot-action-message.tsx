'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';

const ChatbotActionMessage = () => {
  return (
    <BadgeUrgent
      color="blue"
      className="cursor-pointer h-8 flex items-center justify-center"
      rounded="sm"
      disabled
    >
      Soạn tin nhắn
    </BadgeUrgent>
  );
};

export default ChatbotActionMessage;
