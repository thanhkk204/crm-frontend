import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, MouseEvent } from 'react';
import type { ObjectFilterDropdownFilterSelectProps } from './object-filter-dropdown-filter-select';
import { DropdownMenuItem, DropdownMenuLabel } from '@/components/shadcn-ui/dropdown-menu';
import { FilterDropdownMenuItem, FilterWrapperScroll } from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import { SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS } from '@/constants/settings-composite-field-type-configs';
import { getCompositeSubFieldLabel } from '@/utils/fields/get-composite-sub-field-label';
import { getFilterableFieldTypeLabel } from '@/utils/fields/get-filterable-field-type-label';
import { IconChevronLeft } from '@tabler/icons-react';
import { useCallback, useMemo } from 'react';

export type ObjectFilterDropdownFilterSelectCompositeFieldSubMenuProps = {
  handleBackSubmenu?: () => void;
  currentField?: FieldMetadataItem;
} & Pick<ObjectFilterDropdownFilterSelectProps, 'handleClick'>;

const ObjectFilterDropdownFilterSelectCompositeFieldSubMenu: FC<ObjectFilterDropdownFilterSelectCompositeFieldSubMenuProps> = ({
  handleBackSubmenu,
  currentField,
  handleClick,
}) => {
  const label = getFilterableFieldTypeLabel(currentField?.type as any);

  const options = useMemo(() => SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS[
    currentField?.type as keyof typeof SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS
  ]?.filterableSubFields
    ?.sort((a, b) => a.localeCompare(b)), [currentField]);

  const handleClickItem = useCallback((e?: MouseEvent<HTMLDivElement, globalThis.MouseEvent>, option?: string) => {
    if (!currentField) {
      return;
    }
    handleClick?.({ e, field: currentField, shouldShowSubMenu: false, nameSub: option });
  }, [handleClick, currentField]);

  return (
    <>
      <DropdownMenuLabel className="p-1 border-b">
        <div className="flex items-center gap-2 h-7">
          <HoverItem className="rounded p-1 text-999999" onClick={handleBackSubmenu}>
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

        {options?.map((option) => {
          const current = getCompositeSubFieldLabel(
            currentField?.type as any,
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
                icon={currentField?.icon as any}
              />
            </DropdownMenuItem>
          );
        })}
      </FilterWrapperScroll>
    </>
  );
};

export default ObjectFilterDropdownFilterSelectCompositeFieldSubMenu;
