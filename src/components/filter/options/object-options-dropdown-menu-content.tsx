import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import IconsPopover from '@/components/ui/icons-popover';

const ObjectOptionsDropdownMenuContent = () => {
  return (
    <>
      <DropdownMenuLabel className="flex items-center gap-1 p-1">
        <IconsPopover size="sma" />
        <InputDebouncedField
          name="name"
          placeholder="Nhập hiển thị"
          className="h-7 placeholder-shown:font-normal placeholder-shown:text-sm rounded text-sm"
        />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1">
        <FilterDropdownMenuItem
          icon="IconTable"
          label="Layout · Table"
          isChevron
        />
      </DropdownMenuItem>
      <DropdownMenuSeparator className="my-0" />

      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconListDetails"
            label="Fields · 4 shown"
            isChevron
          />
        </DropdownMenuItem>

        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconLayoutList"
            label="Group"
            isChevron
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconCopy"
            label="Copy link to view"
          />
        </DropdownMenuItem>

        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconTrash"
            label="Delete view"
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </>
  );
};

export default ObjectOptionsDropdownMenuContent;
