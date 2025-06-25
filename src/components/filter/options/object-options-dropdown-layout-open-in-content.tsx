import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterBackButtonHeader, FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';

const ObjectOptionsDropdownLayoutOpenInContent = () => {
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Open in" />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconLayoutSidebarRight"
            label="Side Panel"
          />
        </DropdownMenuItem>

        <DropdownMenuItem>
          <FilterDropdownMenuItem
            icon="IconLayoutNavbar"
            label="Record Page"
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>

    </div>
  );
};

export default ObjectOptionsDropdownLayoutOpenInContent;
