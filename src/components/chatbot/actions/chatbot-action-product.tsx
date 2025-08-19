'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';

const ChatbotActionProduct = () => {
  return (
    <LinkLanguage href={routerPath.settings}>
      <BadgeUrgent
        color="blue"
        className="cursor-pointer h-8 flex items-center justify-center "
        rounded="sm"
        disabled
      >
        Sản phẩm
      </BadgeUrgent>
    </LinkLanguage>
  );
};

export default ChatbotActionProduct;
