'use client';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import LinkLanguage from '@/components/ui/link-language';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { formatReplaceKey } from '@/utils/join-url';

const ChatbotActionProduct = () => {
  return (
    <LinkLanguage
      href={formatReplaceKey(dynamicPaths.settingTab, 'company', 'product')}
    >
      <BadgeUrgent
        color="blue"
        className="cursor-pointer h-8 flex items-center justify-center "
        rounded="sm"
      >
        Sản phẩm
      </BadgeUrgent>
    </LinkLanguage>
  );
};

export default ChatbotActionProduct;
