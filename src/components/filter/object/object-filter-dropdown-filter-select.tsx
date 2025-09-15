/* eslint-disable jsx-a11y/no-autofocus */
import type { ApplyRecordFilterValue } from '@/types/fields/apply-record-filter';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC } from 'react';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import SelectScrollSortDirection from '@/components/selects-scroll/select-scoll-sort-direction';
import {
  DropdownMenuItem,
  DropdownMenuLabel,
} from '@/components/shadcn-ui/dropdown-menu';
import {
  FilterDropdownMenuItem,
  FilterWrapperScroll,
} from '@/components/ui/filter-dropdown';
import { isCompositeField } from '@/utils/fields/is-composite-field';
import { useMemo, useState } from 'react';

export type ObjectFilterDropdownFilterSelectProps = {
  fields?: FieldMetadataItem[];
  handleClick?: ApplyRecordFilterValue['handleClick'];
  isSort?: boolean;
  direction?: string;
  onChangeSelectedDirection?: (selected: string) => void;
};

const ObjectFilterDropdownFilterSelect: FC<
  ObjectFilterDropdownFilterSelectProps
> = ({ fields, handleClick, isSort, direction, onChangeSelectedDirection }) => {
  const [search, setSearch] = useState('');

  const newFields = useMemo(() => {
    return (fields ?? []).filter(fieldMetadataItem =>
      fieldMetadataItem.label
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase()),
    );
  }, [search, fields]);

  return (
    <>
      {isSort && (
        <DropdownMenuLabel className="p-1 border-b">
          <SelectScrollSortDirection
            buttonProps={{
              className: 'rounded-none border-0 shadow-none h-7',
            }}
            selected={direction}
            onChangeSelected={selected =>
              onChangeSelectedDirection?.(selected as string)}
          />
        </DropdownMenuLabel>
      )}

      <DropdownMenuLabel className="p-1 border-b">
        <InputFilter
          data-tabindex
          tabIndex={0}
          placeholder="Search fields"
          className="rounded-none border-0 text-333333 shadow-none py-0 px-3 h-7 placeholder-shown:text-sm"
          startContent={<></>}
          onChangeValue={value => setSearch(value)}
          autoFocus
        />
      </DropdownMenuLabel>

      <FilterWrapperScroll>
        {newFields?.map((field) => {
          const shouldShowSubMenu = isSort
            ? false
            : isCompositeField(field.type);
          return (
            <DropdownMenuItem
              key={field?.id}
              className="cursor-pointer"
              tabIndex={-1}
              onClick={e => handleClick?.({ field, e, shouldShowSubMenu })}
            >
              <FilterDropdownMenuItem
                icon={field?.icon as any}
                label={field?.label}
                isChevron={shouldShowSubMenu}
              />
            </DropdownMenuItem>
          );
        })}
      </FilterWrapperScroll>
    </>
  );
};

export default ObjectFilterDropdownFilterSelect;
