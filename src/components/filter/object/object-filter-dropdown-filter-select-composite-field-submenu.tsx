import type { ApplyRecordFilterValue } from '@/types/fields/apply-record-filter';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, MouseEvent } from 'react';
import { DropdownMenuItem, DropdownMenuLabel } from '@/components/shadcn-ui/dropdown-menu';
import { FilterDropdownMenuItem, FilterWrapperScroll } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import { isCompositeFieldTypeSubFieldsFilterable } from '@/helpers/filter/is-composite-field-type-filterable';
import { getCompositeSubFieldLabel } from '@/utils/fields/get-composite-sub-field-label';
import { getFilterableFieldTypeLabel } from '@/utils/fields/get-filterable-field-type-label';
import { getSettingCompositeFieldTypeConfig } from '@/utils/fields/get-setting-composite-field-type-config';
import { isDefined } from '@/utils/isDefined';
import { IconChevronLeft } from '@tabler/icons-react';
import { useCallback, useMemo } from 'react';

export type ObjectFilterDropdownFilterSelectCompositeFieldSubMenuProps = Pick<ApplyRecordFilterValue, 'handleClick' | 'handleClearFilter'> & {
  field?: FieldMetadataItem;
};

const ObjectFilterDropdownFilterSelectCompositeFieldSubMenu: FC<ObjectFilterDropdownFilterSelectCompositeFieldSubMenuProps> = ({
  handleClick,
  handleClearFilter,
  field,
}) => {
  const type = field?.type as any;
  const label = type ? getFilterableFieldTypeLabel(type as any) : '';
  const subFieldsAreFilterable
    = isDefined(field)
      && isCompositeFieldTypeSubFieldsFilterable(
        field.type,
      );
  const options = useMemo(() => getSettingCompositeFieldTypeConfig(type), [type]);

  const handleClickItem = useCallback((e?: MouseEvent<HTMLDivElement, globalThis.MouseEvent>, option?: string) => {
    handleClick?.({ e, shouldShowSubMenu: false, subFieldName: option, field });
  }, [handleClick, field]);

  return (
    <>
      <DropdownMenuLabel className="p-1 border-b">
        <div className="flex items-center gap-2 h-7">
          <HoverItem className="rounded p-1 text-999999" onClick={handleClearFilter}>
            <IconChevronLeft size={16} />
          </HoverItem>
          <span className="select-none">{label}</span>
        </div>
      </DropdownMenuLabel>

      <FilterWrapperScroll>
        <DropdownMenuItem
          className="cursor-pointer"
          asChild
          onClick={handleClickItem}
        >
          <FilterDropdownMenuItem
            icon="IconApps"
            label={`Any ${label} field`}
          />
        </DropdownMenuItem>

        {subFieldsAreFilterable && options?.map((option) => {
          const current = getCompositeSubFieldLabel(
            type,
            option,
          );
          return (
            <DropdownMenuItem
              className="cursor-pointer"
              key={current}
              asChild
              onClick={e => handleClickItem(e, option)}
            >
              <FilterDropdownMenuItem
                key={current}
                label={current}
                icon={field?.icon as any}
              />
            </DropdownMenuItem>
          );
        })}
      </FilterWrapperScroll>
    </>
  );
};

export default ObjectFilterDropdownFilterSelectCompositeFieldSubMenu;
