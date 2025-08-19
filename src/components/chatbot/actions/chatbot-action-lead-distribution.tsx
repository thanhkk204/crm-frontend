'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';

const ChatbotActionLeadDistribution = () => {
  return (
    <BadgeUrgent
      color="teal"
      className="cursor-pointer h-8 flex items-center justify-center"
      rounded="sm"
      disabled
    >
      Phân bổ lead
    </BadgeUrgent>
  );
};

export default ChatbotActionLeadDistribution;
