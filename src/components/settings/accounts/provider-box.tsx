import type { FC } from 'react';
import type { StatusAccountsProps } from './status-accounts';
import HoverItem from '@/components/ui/hover-item';
import { ProviderIcons } from '@/configs/provider';
import { IconDotsVertical, IconPlus } from '@tabler/icons-react';
import { StatusAccounts } from './status-accounts';

type ProviderBoxProps = {
  type?: keyof typeof ProviderIcons;
  email?: string;
} & StatusAccountsProps;

const ProviderBox: FC<ProviderBoxProps> = ({
  email,
  type,
  calendarChannels,
  messageChannels,
}) => {
  const Icon = type ? ProviderIcons[type] : undefined;
  return (
    <div className="border rounded-md overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 p-2 pl-3 min-h-6 bg-luminous-white">
          {Icon && <Icon size={16} />}
          <span className="text-sm font-medium text-666666">{email}</span>
        </div>
        <div className="flex items-center gap-1 pr-2">
          <StatusAccounts
            calendarChannels={calendarChannels}
            messageChannels={messageChannels}
          />
          <HoverItem className="w-fit p-1 !rounded-md">
            <IconDotsVertical size={15} />
          </HoverItem>
        </div>
      </div>

      <div className="p-1 border-t">
        <HoverItem className="rounded flex items-center gap-2">
          <IconPlus size={16} />
          <span className="text-sm text-666666">Add accounts</span>
        </HoverItem>
      </div>
    </div>
  );
};

export default ProviderBox;
