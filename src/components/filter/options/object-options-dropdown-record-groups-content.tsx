import type { ViewGroupCreateInput } from '@/generated/graphql';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { SelectDisplay } from '@/components/settings/fields/display/select-display';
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
import HoverItem from '@/components/ui/hover-item';
import { OptionsRecordGroup } from '@/configs/options/object-options';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { useUpdateViewGroup } from '@/services/client/metadata/use-update-view-group';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { cn } from '@/utils/cn';
import { jointLabelOption } from '@/utils/functions';
import { IconEyeOff, IconGripVertical } from '@tabler/icons-react';
import { useMemo } from 'react';

const ObjectOptionsDropdownRecordGroupsContent = () => {
  const { view, recordGroupFieldMetadata }
    = useObjectOptionsDropdownViewProvider();
  const { isShowFieldHidden, visibleGroupFields } = useMemo(() => {
    return (view?.viewGroups?.edges ?? [])?.reduce(
      (total, current) => {
        const newCurrent = current?.node as ViewGroupCreateInput;
        if (newCurrent?.isVisible) {
          total.visibleGroupFields.push(newCurrent);
        } else {
          total.isShowFieldHidden = true;
        }
        return total;
      },
      { isShowFieldHidden: false, visibleGroupFields: [] } as {
        isShowFieldHidden: boolean;
        visibleGroupFields: ViewGroupCreateInput[];
      },
    );
  }, [view?.viewGroups?.edges]);
  const { handleContentChange, objectContent, handleObjectContentChange }
    = useObjectOptionsDropdownViewContentProvider();
  const isHidenEmptyGroup = objectContent?.isHidenEmptyGroup;
  const currentSort = useMemo(
    () => OptionsRecordGroup?.find(obj => obj?.value === objectContent?.sort),
    [objectContent?.sort],
  );
  const { handleUpdateRecord } = useUpdateViewGroup();

  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Group" onBack={handleContentChange} />
      </DropdownMenuLabel>

      <DropdownMenuSeparator className="my-0" />

      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem
          onClick={e =>
            handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS_FIELDS, e)}
        >
          <FilterDropdownMenuItem
            icon="IconLayoutList"
            label={jointLabelOption('Group by', 'Kaban')}
            isChevron
          />
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={e =>
            handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS_SORT, e)}
        >
          <FilterDropdownMenuItem
            icon="IconSortDescending"
            label={jointLabelOption('Sort', currentSort?.label)}
            isChevron
          />
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={e =>
            handleObjectContentChange(
              {
                isHidenEmptyGroup: !isHidenEmptyGroup,
              },
              e,
            )}
        >
          <FilterDropdownMenuItem
            icon="IconCircleOff"
            label="Hide empty groups"
          />
          <SwitchField checked={isHidenEmptyGroup} />
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />

      {!isHidenEmptyGroup && visibleGroupFields?.length > 0 && (
        <>
          <DropdownMenuGroup>
            <DropdownMenuLabel className="p-0 w-full">
              <span className="text-b3b3b3 bg-[#00000005] font-semibold py-1 px-2 text-xs w-full inline-block">
                Visible groups
              </span>
            </DropdownMenuLabel>

            {visibleGroupFields?.map((item) => {
              const viewGroup = recordGroupFieldMetadata?.options?.find(
                option => item?.fieldValue === option?.value,
              );
              return (
                <DropdownMenuItem
                  key={item?.id}
                  className="flex items-center justify-between gap-1 group cursor-grab"
                >
                  <div className="flex items-center gap-1">
                    <IconGripVertical size={16} className="text-999999" />
                    <div
                      className={cn(
                        !viewGroup?.label && 'border rounded border-dashed',
                      )}
                    >
                      <SelectDisplay
                        color={viewGroup?.color}
                        label={viewGroup?.label ?? 'No Value'}
                      />
                    </div>
                  </div>

                  <HoverItem
                    className="rounded p-1 cursor-pointer"
                    onClick={(e) => {
                      item?.id
                      && handleUpdateRecord(item?.id, {
                        isVisible: false,
                        position: item?.position ?? 0,
                      });
                      e.preventDefault();
                    }}
                  >
                    <IconEyeOff
                      size={16}
                      className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
                    />
                  </HoverItem>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="my-0" />
        </>
      )}

      {isShowFieldHidden && (
        <>
          <DropdownMenuItem
            className="m-1"
            onClick={e =>
              handleContentChange(CONTENT_TYPE_OPTIONS.HIDDEN_RECORD_GROUPS, e)}
          >
            <FilterDropdownMenuItem
              icon="IconEyeOff"
              label="Hidden Kaban"
              isChevron
            />
          </DropdownMenuItem>
        </>
      )}
    </div>
  );
};

export default ObjectOptionsDropdownRecordGroupsContent;
