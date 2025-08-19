'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';

const ChatbotActionReport = () => {
  return (
    <LinkLanguage href={routerPath.reportManagement}>
      <BadgeUrgent
        color="green"
        className="cursor-pointer h-8 flex items-center justify-center"
        rounded="sm"
      >
        Xem báo cáo
      </BadgeUrgent>
    </LinkLanguage>
  );
};

export default ChatbotActionReport;
