import type { IconProps } from '@tabler/icons-react';
import type { FC } from 'react';
import { IconChevronRight } from '@tabler/icons-react';
import {
  SelectorDescription,
  SelectorTitle,
  SelectorWrapper,
  SelectorWrapperIcon,
} from '@/components/ui/selector';

type SelectorAccountsBoxProps = {
  title?: string;
  description?: string;
  icon?: FC<IconProps>;
};

const SelectorAccountsBox: FC<SelectorAccountsBoxProps> = ({
  description,
  icon: Icon,
  title,
}) => {
  return (
    <SelectorWrapper
      resetFlex
      className="p-2 transition-colors duration-300 hover:bg-silver-gray hover:cursor-pointer"
    >
      <div className="flex items-center gap-2">
        <SelectorWrapperIcon className="border-none w-auto h-auto bg-transparent">
          {Icon && <Icon size={24} className="text-slate-gray" />}
        </SelectorWrapperIcon>
        <SelectorTitle className="flex-1">{title}</SelectorTitle>
        <IconChevronRight size={15} className="text-[#666666]" />
      </div>
      {description && (
        <SelectorDescription as="p" className="pl-8 pb-2">
          {description}
        </SelectorDescription>
      )}
    </SelectorWrapper>
  );
};

export default SelectorAccountsBox;
