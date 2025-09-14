import { useMemo } from 'react';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/shadcn-ui/dropdown-menu';
import CopyBox from '@/components/ui/copy-box';
import { FilterDropdownMenuItem } from '@/components/ui/filter-dropdown';
import IconsPopover from '@/components/ui/icons-popover';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { ViewKeyEnum } from '@/generated/graphql';
import { useDeleteViewField } from '@/services/client/metadata/use-delete-view-field';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { capitalize } from '@/utils/capitalize';
import { jointLabelOption } from '@/utils/functions';
import { getBaseUrl } from '@/utils/helpers';
import { isDefined } from '@/utils/isDefined';
import { formatReplaceKey, joinPathParent } from '@/utils/join-url';

const ObjectOptionsDropdownMenuContent = () => {
  const {
    view,
    countVisibleFields,
    objectMetadataItem,
    recordGroupFieldMetadata,
  } = useObjectOptionsDropdownViewProvider();
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();
  const urlTextView = useMemo(
    () =>
      joinPathParent(
        getBaseUrl(),
        formatReplaceKey(
          dynamicPaths.objectView,
          objectMetadataItem?.namePlural ?? '',
          view?.id,
        ),
      ),
    [objectMetadataItem, view?.id],
  );
  const labelGroupField = recordGroupFieldMetadata?.label;
  const isDefaultView = view?.key === ViewKeyEnum.INDEX;
  const { handleOneRecord, loading } = useDeleteViewField();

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
      <DropdownMenuItem
        className="m-1"
        onClick={e => handleContentChange(CONTENT_TYPE_OPTIONS.LAYOUT, e)}
      >
        <FilterDropdownMenuItem
          icon="IconTable"
          label={jointLabelOption('Layout', capitalize(view?.type ?? ''))}
          isChevron
        />
      </DropdownMenuItem>
      <DropdownMenuSeparator className="my-0" />

      <DropdownMenuGroup className="p-1">
        <DropdownMenuItem
          onClick={e => handleContentChange(CONTENT_TYPE_OPTIONS.FIELDS, e)}
        >
          <FilterDropdownMenuItem
            icon="IconListDetails"
            label={jointLabelOption('Fields', `${countVisibleFields} shown`)}
            isChevron
          />
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={isDefaultView}
          onClick={e =>
            handleContentChange(
              isDefined(recordGroupFieldMetadata)
                ? CONTENT_TYPE_OPTIONS.RECORD_GROUPS
                : CONTENT_TYPE_OPTIONS.RECORD_GROUPS_FIELDS,
              e,
            )}
          className="truncate"
        >
          <FilterDropdownMenuItem
            className="truncate [&>div]:truncate"
            icon="IconLayoutList"
            label={jointLabelOption(
              'Group',
              isDefaultView ? 'Not available on Default View' : labelGroupField,
            )}
            isChevron={!isDefaultView}
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        <CopyBox text={urlTextView}>
          <DropdownMenuItem onClick={e => e.preventDefault()}>
            <FilterDropdownMenuItem icon="IconCopy" label="Copy link to view" />
          </DropdownMenuItem>
        </CopyBox>

        <DropdownMenuItem
          disabled={loading || isDefaultView}
          onClick={(e) => {
            handleOneRecord(view?.id);
            e.preventDefault();
          }}
        >
          <FilterDropdownMenuItem icon="IconTrash" label="Delete view" />
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </>
  );
};

export default ObjectOptionsDropdownMenuContent;
