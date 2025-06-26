import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterBackButtonHeader, FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import { IconCheck } from '@tabler/icons-react';

const ObjectOptionsDropdownRecordGroupFieldsContent = () => {
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Group by" />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <InputFilter
        data-tabindex
        tabIndex={0}
        placeholder="Search fields"
        className="rounded-none border-0 text-333333 shadow-none py-0 px-3 h-7 placeholder-shown:text-sm"
        startContent={<></>}
      />
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1 space-y-1">
        <HoverItem active className="rounded p-1 flex justify-between items-center cursor-pointer text-666666">
          <span className="text-sm">None</span>
          <IconCheck size={16} />
        </HoverItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1">
        <FilterDropdownMenuItem
          icon="IconSettings"
          label="Create select field"
        />
      </DropdownMenuItem>
    </div>
  );
};

export default ObjectOptionsDropdownRecordGroupFieldsContent;
