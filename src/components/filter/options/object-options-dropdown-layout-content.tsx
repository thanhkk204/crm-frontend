import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterBackButtonHeader, FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';

const ObjectOptionsDropdownLayoutContent = () => {
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Layout" />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconTable"
            label="Table"
            isChevron
          />
        </DropdownMenuItem>

        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconLayoutKanban"
            label="Kanban · Create Select"
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1">
        <FilterDropdownMenuItem
          icon="IconLayoutSidebarRight"
          label="Open in · Side Panel"
          isChevron
        />
      </DropdownMenuItem>
    </div>
  );
};

export default ObjectOptionsDropdownLayoutContent;
