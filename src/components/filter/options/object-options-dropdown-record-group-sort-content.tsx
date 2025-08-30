import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/shadcn-ui/dropdown-menu';
import {
  FilterBackButtonHeader,
  FilterDropdownMenuItem,
} from '@/components/ui/filter-dropdown';
import { OptionsRecordGroup } from '@/configs/options/object-options';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';

const ObjectOptionsDropdownRecordGroupSortContent = () => {
  const { handleContentChange, objectContent, handleObjectContentChange }
    = useObjectOptionsDropdownViewContentProvider();
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader
          label="Sort"
          onBack={() => handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS)}
        />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="m-1">
        {OptionsRecordGroup?.map((record) => {
          const isActive = record?.value === objectContent?.sort;
          return (
            <DropdownMenuItem
              key={record?.value}
              className="cursor-pointer"
              onClick={e =>
                handleObjectContentChange({ sort: record?.value as any }, e)}
            >
              <FilterDropdownMenuItem
                icon={record?.icon as any}
                label={record?.label}
                isChevron={isActive}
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
