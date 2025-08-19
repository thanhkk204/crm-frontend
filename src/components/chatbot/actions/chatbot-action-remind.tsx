'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';

const ChatbotActionRemind = () => {
  return (
    <BadgeUrgent
      color="yellow"
      className="cursor-pointer h-8 flex items-center justify-center"
      rounded="sm"
      disabled
    >
      Nhắc nhở
    </BadgeUrgent>
  );
};

export default ChatbotActionRemind;
