/* eslint-disable jsx-a11y/no-autofocus */
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, MouseEvent } from 'react';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { DropdownMenuItem, DropdownMenuLabel } from '@/components/shadcn-ui/dropdown-menu';
import { FilterDropdownMenuItem, FilterWrapperScroll } from '@/components/ui/filter-dropdown';
import { isCompositeField } from '@/utils/fields/is-composite-field';
import { useMemo, useState } from 'react';

export type PlayloadHandleClickObjFilter = {
  field: FieldMetadataItem;
  shouldShowSubMenu?: boolean;
  e?: MouseEvent<HTMLDivElement, globalThis.MouseEvent>;
  nameSub?: string;
};

export type ObjectFilterDropdownFilterSelectProps = {
  fields?: FieldMetadataItem[];
  handleClick?: (obj: PlayloadHandleClickObjFilter) => void;
};

const ObjectFilterDropdownFilterSelect: FC<ObjectFilterDropdownFilterSelectProps> = ({ fields, handleClick }) => {
  const [search, setSearch] = useState('');

  const newFields = useMemo(() => {
    return (fields ?? []).filter(fieldMetadataItem =>
      fieldMetadataItem.label
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase()));
  }, [search, fields]);

  return (
    <>
      <DropdownMenuLabel className="p-1 border-b">
        <InputFilter
          data-tabindex
          tabIndex={0}
          placeholder="Search fields"
          className="rounded-none border-0 text-333333 shadow-none py-0 px-3 h-7"
          startContent={<></>}
          onChangeValue={value => setSearch(value)}
          autoFocus
        />
      </DropdownMenuLabel>

      <FilterWrapperScroll>
        {
          newFields?.map((field) => {
            const shouldShowSubMenu = isCompositeField(field.type);
            return (
              <DropdownMenuItem
                key={field?.id}
                className="cursor-pointer"
                tabIndex={-1}
              >
                <FilterDropdownMenuItem
                  icon={field?.icon as any}
                  label={field?.label}
                  isChevron={shouldShowSubMenu}
                  onClick={e => handleClick?.({ field, e, shouldShowSubMenu })}
                />
              </DropdownMenuItem>
            );
          })
        }
      </FilterWrapperScroll>

    </>
  );
};

export default ObjectFilterDropdownFilterSelect;
