'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';

const ChatbotActionContractAi = () => {
  return (
    <BadgeUrgent
      color="green"
      className="cursor-pointer h-8 flex items-center justify-center"
      rounded="sm"
      disabled
    >
      Hợp đồng ai
    </BadgeUrgent>
  );
};

export default ChatbotActionContractAi;
