import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterBackButtonHeader, FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';

const OptionsRecordGroup = [{
  icon: 'IconHandMove',
  label: 'Manual',
  value: 'Manual',
}, {
  icon: 'IconSortAZ',
  label: 'Alphabetical',
  value: 'Alphabetical',
}, {
  icon: 'IconSortZA',
  label: 'Reverse Alphabetical',
  value: 'Reverse Alphabetical',
}];

const ObjectOptionsDropdownRecordGroupSortContent = () => {
  const { handleConentChange } = useObjectOptionsDropdownViewContentProvider();
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Sort" onBack={() => handleConentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS)} />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="m-1">
        {OptionsRecordGroup?.map((record, index) => {
          return (
            <DropdownMenuItem key={record?.value}>
              <FilterDropdownMenuItem
                icon={record?.icon as any}
                label={record?.label}
                isChevron={index === 0}
                iconChevron="IconCheck"
              />
            </DropdownMenuItem>
          );
        })}

      </DropdownMenuGroup>
    </div>
  );
};

export default ObjectOptionsDropdownRecordGroupSortContent;
