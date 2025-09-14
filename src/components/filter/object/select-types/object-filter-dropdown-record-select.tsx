import type { SelectableItem } from '@/types/fields';
import { uniqBy } from 'lodash-es';
import { useCallback, useMemo, useState } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import HoverItem from '@/components/ui/hover-item';
import { CURRENT_WORKSPACE_MEMBER_SELECTABLE_ITEM_ID } from '@/constants/current-workspace-member-selectable-item-id';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { getRelationObjectMetadataNameSingular } from '@/helpers/object-metadata/get-relation-object-metadata-name-singular';
import { useRecordsForSelect } from '@/hooks/multiple-objects/use-records-for-select';
import { checkboxValueSelected } from '@/utils/clients/control-form-selected';
import { parseJson } from '@/utils/parse-json';

const ObjectFilterDropdownRecordSelect = () => {
  const [search, setSearch] = useState('');
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();
  const field = applyOneRecordFilter?.field;
  const values = parseJson<any>(applyOneRecordFilter?.value);
  const selectedRecordIds = useMemo(
    () => values?.selectedRecordIds || [],
    [values],
  );

  const objectNameSingular = getRelationObjectMetadataNameSingular({
    field,
  });

  const { recordsToSelect, loading, filteredSelectedRecords }
    = useRecordsForSelect({
      searchFilterText: search,
      selectedIds: [],
      objectNameSingular: objectNameSingular ?? '',
      limit: 10,
    });

  const newFilteredSelectedRecords = useMemo(() => {
    return uniqBy(
      [...(filteredSelectedRecords ?? []), ...(recordsToSelect ?? [])],
      'id',
    );
  }, [recordsToSelect, filteredSelectedRecords]);

  const handleSelect = useCallback(
    (item: SelectableItem) => {
      const isItemCurrentWorkspaceMember
        = item.id === CURRENT_WORKSPACE_MEMBER_SELECTABLE_ITEM_ID;
      const newSelections = checkboxValueSelected(selectedRecordIds, item.id);

      const displayNames = recordsToSelect?.reduce((total, current) => {
        const isExis = newSelections?.includes(current?.id);
        if (isExis) {
          total.push(current?.name);
        }
        return total;
      }, [] as string[]);

      handleSetApplyRecordFilter({
        value: JSON.stringify({
          isItemCurrentWorkspaceMember,
          selectedRecordIds: newSelections,
        }),
        displayValue: displayNames?.join(', '),
      });
    },
    [selectedRecordIds, handleSetApplyRecordFilter, recordsToSelect],
  );

  return (
    <div>
      <InputDebouncedField
        placeholder={applyOneRecordFilter?.field?.label ?? ''}
        className="border-0 shadow-none h-8 p-0 px-1"
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        value={search}
        onValueChange={value => setSearch(value)}
      />
      <div className="border-t flex flex-col gap-1 pt-1">
        {newFilteredSelectedRecords?.map((item) => {
          return (
            <HoverItem
              key={item?.id}
              className="rounded p-1 cursor-pointer flex items-center gap-2"
              onClick={() => handleSelect(item)}
            >
              <CheckboxField
                name="selection"
                checked={selectedRecordIds?.includes(item?.id)}
                className="w-4 h-4 [&>svg]:w-3 [&>svg]:h-3"
              />
              <div className="flex items-center gap-2">
                {item?.name && (
                  <AvatarPlaceholder
                    placeholderColorSeed={item?.id}
                    name={item?.name}
                  />
                )}
                <span className="text-sm">{item?.name}</span>
              </div>
            </HoverItem>
          );
        })}
        {newFilteredSelectedRecords?.length <= 0 && !loading && (
          <HoverItem className="flex items-center text-sm rounded p-1">
            No results
          </HoverItem>
        )}
        {loading && <Skeleton className="h-6" />}
      </div>
    </div>
  );
};

export default ObjectFilterDropdownRecordSelect;
