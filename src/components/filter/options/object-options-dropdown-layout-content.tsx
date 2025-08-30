import SwitchField from '@/components/custom-fields/control-field/switch-field';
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
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { useUpdateView } from '@/services/client/metadata/use-update-view';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { ViewOpenRecordInType } from '@/types/views';
import { jointLabelOption } from '@/utils/functions';

const layoutDropdown = [
  {
    icon: 'IconTable',
    label: 'Table',
    value: 'table',
  },

  {
    icon: 'IconLayoutKanban',
    label: 'Kanban',
    value: 'kanban',
  },
];

const ObjectOptionsDropdownLayoutContent = () => {
  const { view } = useObjectOptionsDropdownViewProvider();
  const { handleUpdateRecord } = useUpdateView();
  const isKanbanMetadata = !!view?.kanbanFieldMetadataId;
  const isKanban = view?.type === 'kanban';
  const isSidePanel
    = (view?.openRecordIn as any) === ViewOpenRecordInType.SIDE_PANEL;
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader label="Layout" onBack={handleContentChange} />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        {layoutDropdown?.map((layout) => {
          const isChecked = layout?.value === view?.type;
          const isValueKanban = layout?.value === 'kanban';
          return (
            <DropdownMenuItem
              key={layout?.value}
              onClick={(e) => {
                if (!isKanbanMetadata && isValueKanban) {
                  return;
                }
                handleUpdateRecord(view?.id, {
                  type: layout?.value,
                });
                e.preventDefault();
              }}
            >
              <FilterDropdownMenuItem
                icon={layout?.icon as any}
                label={`${layout?.label} ${!isKanbanMetadata && isValueKanban ? '· Create Select' : ''}`}
                isChevron={isChecked}
                iconChevron="IconCheck"
              />
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>

      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="m-1">
        <DropdownMenuItem
          onClick={e =>
            handleContentChange(CONTENT_TYPE_OPTIONS.LAYOUT_OPEN_IN, e)}
        >
          <FilterDropdownMenuItem
            icon={isSidePanel ? 'IconLayoutSidebarRight' : 'IconLayoutNavbar'}
            label={jointLabelOption(
              'Open in',
              isSidePanel ? 'Side Panel' : 'Record Page',
            )}
            isChevron
          />
        </DropdownMenuItem>

        {isKanban && (
          <>
            <DropdownMenuItem
              onClick={e =>
                handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS, e)}
            >
              <FilterDropdownMenuItem
                icon="IconLayoutList"
                label={jointLabelOption('Group', 'Kaban')}
                isChevron
              />
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={(e) => {
                handleUpdateRecord(view?.id, {
                  isCompact: !view?.isCompact,
                });
                e.preventDefault();
              }}
            >
              <FilterDropdownMenuItem
                icon="IconBaselineDensitySmall"
                label="Compact view"
              />
              <SwitchField checked={view?.isCompact || false} />
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuGroup>
    </div>
  );
};

export default ObjectOptionsDropdownLayoutContent;
