import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import { FilterBackButtonHeader, FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon } from '@/components/ui/selector';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { useUpdateViewField } from '@/services/client/metadata/use-update-view-field';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { IconEyeOff, IconGripVertical } from '@tabler/icons-react';

const ObjectOptionsDropdownFieldsContent = () => {
  const { visibleFields } = useObjectOptionsDropdownViewProvider();
  const { handleUpdateRecord } = useUpdateViewField();
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();

  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Fields" onBack={handleContentChange} />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        {visibleFields?.map((field) => {
          return (
            <DropdownMenuItem
              key={field?.id}
              className="flex items-center justify-between gap-1 group cursor-grab"
              disabled={field?.isLabelIdentifier}
            >
              <div className="flex items-center gap-1">
                <IconGripVertical
                  size={16}
                  className="text-999999"
                />
                <SelectorWithIcon
                  icon={(
                    <IconMapping
                      icon={field?.icon as any}
                      size={16}
                    />
                  )}
                  title={field?.label}
                />
              </div>

              {!field?.isLabelIdentifier && (
                <HoverItem
                  className="rounded p-1  cursor-pointer"
                  onClick={(e) => {
                    field?.viewFieldId && handleUpdateRecord(field?.viewFieldId, { position: field?.position, isVisible: false, size: field?.size });
                    e.preventDefault();
                  }}
                >
                  <IconEyeOff
                    size={16}
                    className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
                  />
                </HoverItem>
              )}

            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem
        className="m-1"
        onClick={e => handleContentChange(CONTENT_TYPE_OPTIONS.HIDDEN_FIELDS, e)}
      >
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
