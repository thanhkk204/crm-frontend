import type { MouseEvent } from 'react';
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

const ObjectOptionsDropdownLayoutOpenInContent = () => {
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();
  const { view } = useObjectOptionsDropdownViewProvider();
  const { handleUpdateRecord } = useUpdateView();
  const isSidePanel
    = (view?.openRecordIn as any) === ViewOpenRecordInType.SIDE_PANEL;

  const handleUpdateLayout = (
    openRecordIn: keyof typeof ViewOpenRecordInType,
    e?: MouseEvent<HTMLDivElement, globalThis.MouseEvent>,
  ) => {
    handleUpdateRecord(view?.id, {
      openRecordIn: openRecordIn as any,
    });
    e?.preventDefault();
  };

  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader
          label="Open in"
          onBack={() => handleContentChange(CONTENT_TYPE_OPTIONS.LAYOUT)}
        />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem
          onClick={e =>
            handleUpdateLayout(ViewOpenRecordInType.SIDE_PANEL, e)}
        >
          <FilterDropdownMenuItem
            icon="IconLayoutSidebarRight"
            label="Side Panel"
            isChevron={isSidePanel}
            iconChevron="IconCheck"
          />
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={e =>
            handleUpdateLayout(ViewOpenRecordInType.RECORD_PAGE, e)}
        >
          <FilterDropdownMenuItem
            icon="IconLayoutNavbar"
            label="Record Page"
            isChevron={!isSidePanel}
            iconChevron="IconCheck"
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </div>
  );
};

export default ObjectOptionsDropdownLayoutOpenInContent;
