'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';

const ChatbotActionSendOffers = () => {
  return (
    <BadgeUrgent
      color="pink"
      className="cursor-pointer h-8 flex items-center justify-center"
      rounded="sm"
      disabled
    >
      Gửi ưu đãi
    </BadgeUrgent>
  );
};

export default ChatbotActionSendOffers;
