import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/shadcn-ui/dropdown-menu';
import CopyBox from '@/components/ui/copy-box';
import { FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import IconsPopover from '@/components/ui/icons-popover';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { getBaseUrl } from '@/utils/helpers';
import { formatReplaceKey, joinPathParent } from '@/utils/join-url';
import { useMemo } from 'react';

const ObjectOptionsDropdownMenuContent = () => {
  const { view, countVisibleFields, objectMetadataItem } = useObjectOptionsDropdownViewProvider();
  const { handleConentChange } = useObjectOptionsDropdownViewContentProvider();
  const urlTextView = useMemo(() => joinPathParent(getBaseUrl(), formatReplaceKey(dynamicPaths.objectView, objectMetadataItem?.namePlural ?? '', view?.id)), [objectMetadataItem, view?.id]);

  return (
    <>
      <DropdownMenuLabel className="flex items-center gap-1 p-1">
        <IconsPopover size="sma" selectedIconKey={view?.icon ?? ''} />
        <InputDebouncedField
          name="name"
          placeholder="Nhập hiển thị"
          className="h-7 placeholder-shown:font-normal placeholder-shown:text-sm rounded text-sm"
          value={view?.name ?? ''}
        />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1" onClick={e => handleConentChange(CONTENT_TYPE_OPTIONS.LAYOUT, e)}>
        <FilterDropdownMenuItem
          icon="IconTable"
          label={`Layout · ${view?.type}`}
          isChevron
        />
      </DropdownMenuItem>
      <DropdownMenuSeparator className="my-0" />

      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem onClick={e => handleConentChange(CONTENT_TYPE_OPTIONS.FIELDS, e)}>
          <FilterDropdownMenuItem
            icon="IconListDetails"
            label={`Fields · ${countVisibleFields} shown`}
            isChevron
          />
        </DropdownMenuItem>

        <DropdownMenuItem onClick={e => handleConentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS, e)}>
          <FilterDropdownMenuItem
            icon="IconLayoutList"
            label="Group"
            isChevron
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <CopyBox text={urlTextView}>
          <DropdownMenuItem onClick={e => e.preventDefault()}>
            <FilterDropdownMenuItem
              icon="IconCopy"
              label="Copy link to view"
            />
          </DropdownMenuItem>
        </CopyBox>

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
