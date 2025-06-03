import { Badge } from '@/components/shadcn-ui/badge';
import HoverItem from '@/components/ui/hover-item';
import { ProviderIcons } from '@/configs/provider';
import { IconDotsVertical, IconPlus } from '@tabler/icons-react';

const ProviderBox = () => {
  const Icon = ProviderIcons.google;
  return (
    <div className="border rounded-md overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 p-2 pl-3 min-h-6 bg-[#fcfcfc]">
          <Icon size={16} />
          <span className="text-sm font-medium text-[#666666]">tim@apple.dev</span>
        </div>
        <div className="flex items-center gap-1">
          <Badge className="bg-[#ffe3d3] text-[#743b1b] before:bg-current before:block before:size-1 before:rounded-full flex items-center gap-1 !rounded-full">Not synced</Badge>
          <HoverItem className="w-fit p-1 !rounded-md">
            <IconDotsVertical size={15} />
          </HoverItem>
        </div>
      </div>

      <div className="p-1 border-t">
        <HoverItem className="rounded flex items-center gap-2">
          <IconPlus size={16} />
          <span className="text-sm text-[#666666]">Add accounts</span>
        </HoverItem>
      </div>
    </div>
  );
};

export default ProviderBox;
