import type { ViewGroupCreateInput } from '@/generated/graphql';
import { IconEye, IconGripVertical } from '@tabler/icons-react';
import { useEffect, useMemo } from 'react';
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
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { useUpdateViewGroup } from '@/services/client/metadata/use-update-view-group';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { cn } from '@/utils/cn';

const ObjectOptionsDropdownHiddenRecordGroupsContent = () => {
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();
  const { view, recordGroupFieldMetadata }
    = useObjectOptionsDropdownViewProvider();
  const hiddenGroupFields = useMemo(() => {
    return (view?.viewGroups?.edges ?? [])?.reduce((total, current) => {
      const newCurrent = current?.node as ViewGroupCreateInput;
      if (!newCurrent?.isVisible) {
        total.push(newCurrent);
      }
      return total;
    }, [] as ViewGroupCreateInput[]);
  }, [view?.viewGroups?.edges]);
  const { handleUpdateRecord } = useUpdateViewGroup();

  useEffect(() => {
    if (hiddenGroupFields?.length <= 0) {
      handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS);
    }
  }, [hiddenGroupFields?.length, handleContentChange]);

  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader
          label="Hidden Fields"
          onBack={() => handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS)}
        />
      </DropdownMenuLabel>

      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        {hiddenGroupFields?.map((item) => {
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
                className="rounded p-1  cursor-pointer"
                onClick={(e) => {
                  item?.id
                  && handleUpdateRecord(item?.id, {
                    isVisible: true,
                    position: item?.position ?? 0,
                  });
                  e.preventDefault();
                }}
              >
                <IconEye
                  size={16}
                  className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
                />
              </HoverItem>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />

      <DropdownMenuItem className="m-1" asChild>
        <FilterDropdownMenuItem icon="IconSettings" label="Edit field values" />
      </DropdownMenuItem>
    </div>
  );
};

export default ObjectOptionsDropdownHiddenRecordGroupsContent;
