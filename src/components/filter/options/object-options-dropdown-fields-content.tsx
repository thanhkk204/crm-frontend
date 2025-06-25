import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterBackButtonHeader, FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon } from '@/components/ui/selector';
import { IconEyeOff, IconGripVertical } from '@tabler/icons-react';

const ObjectOptionsDropdownFieldsContent = () => {
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Fields" />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem className="flex items-center justify-between gap-1 group cursor-grab">
          <div className="flex items-center gap-1">
            <IconGripVertical size={16} className="text-999999" />
            <SelectorWithIcon icon={<IconMapping icon="IconUser" size={16} />} title="Name" />
          </div>
          <HoverItem className="rounded p-1  cursor-pointer">
            <IconEyeOff
              size={16}
              className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
            />
          </HoverItem>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center justify-between gap-1 group cursor-grab">
          <div className="flex items-center gap-1">
            <IconGripVertical size={16} className="text-999999" />
            <SelectorWithIcon icon={<IconMapping icon="IconUser" size={16} />} title="Name" />
          </div>
          <HoverItem className="rounded p-1  cursor-pointer">
            <IconEyeOff
              size={16}
              className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
            />
          </HoverItem>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center justify-between gap-1 group cursor-grab">
          <div className="flex items-center gap-1">
            <IconGripVertical size={16} className="text-999999" />
            <SelectorWithIcon icon={<IconMapping icon="IconUser" size={16} />} title="Name" />
          </div>
          <HoverItem className="rounded p-1  cursor-pointer">
            <IconEyeOff
              size={16}
              className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
            />
          </HoverItem>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1">
        <FilterDropdownMenuItem
          icon="IconEyeOff"
          label="Hidden Fields"
          isChevron
        />
      </DropdownMenuItem>
    </div>
  );
};

export default ObjectOptionsDropdownFieldsContent;
