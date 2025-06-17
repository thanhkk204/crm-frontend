'use client';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, MouseEvent, PropsWithChildren } from 'react';
import { SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS } from '@/constants/settings-composite-field-type-configs';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { getCompositeSubFieldLabel } from '@/utils/fields/get-composite-sub-field-label';
import { getFilterableFieldTypeLabel } from '@/utils/fields/get-filterable-field-type-label';
import { isCompositeField } from '@/utils/fields/is-composite-field';
import { ScrollArea } from '@radix-ui/react-scroll-area';
import { IconChevronLeft } from '@tabler/icons-react';
import { useCallback, useMemo, useState } from 'react';
import { InputFilter } from '../custom-fields/text-field/input-filter';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '../shadcn-ui/dropdown-menu';
import { FilterDropdownButton, FilterDropdownMenuItem } from '../ui/filter-dropdown';
import HoverItem from '../ui/hover-item';

type MultipleFiltersDropdownContentProps = {
  fields?: FieldMetadataItem[];
} & PropsWithChildren;

const MultipleFiltersDropdownContent: FC<MultipleFiltersDropdownContentProps> = ({ fields, children }) => {
  const { isOpen, onOpenChange } = useDisclosure();
  const [currentField, setCurrentField] = useState<FieldMetadataItem>();
  const [isSubmenuAction, setIsSubmenuAction] = useState(false);
  const [shouldShowFilterInput, setShouldShowFilterInput] = useState(true);
  const isShowFilter = shouldShowFilterInput || !isSubmenuAction;

  const options = useMemo(() => SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS[
    currentField?.type as keyof typeof SETTINGS_COMPOSITE_FIELD_TYPE_CONFIGS
  ]?.filterableSubFields
    ?.sort((a, b) => a.localeCompare(b)), [currentField]);

  const handleClick = useCallback((field: FieldMetadataItem, shouldShowSubMenu?: boolean, e?: MouseEvent<HTMLDivElement, globalThis.MouseEvent>) => {
    if (shouldShowSubMenu) {
      setIsSubmenuAction(true);
      setCurrentField(field);
      e?.preventDefault();
    }
    setShouldShowFilterInput(false);
  }, []);

  const handleBackSubmenu = useCallback(() => {
    setCurrentField(undefined);
    setIsSubmenuAction(false);
    setShouldShowFilterInput(true);
  }, []);

  return (
    <DropdownMenu open={isOpen} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <FilterDropdownButton>{children}</FilterDropdownButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52 p-0" popoverTarget="body">
        <DropdownMenuLabel className="p-1 border-b">
          {isShowFilter && (
            <InputFilter
              placeholder="Search fields"
              className="rounded-none border-0 text-333333 shadow-none py-0 px-3 h-7"
              startContent={<></>}
            />
          )}

          {
            isSubmenuAction && (
              <div className="flex items-center gap-2 h-7">
                <HoverItem className="rounded p-1 text-999999" onClick={() => handleBackSubmenu()}>
                  <IconChevronLeft size={16} />
                </HoverItem>
                <span className="select-none">{getFilterableFieldTypeLabel(currentField?.type as any)}</span>
              </div>
            )
          }

        </DropdownMenuLabel>
        <ScrollArea className="[&>div]:max-h-96 p-1">
          {!isSubmenuAction && fields?.map((field) => {
            const shouldShowSubMenu = isCompositeField(field.type);
            return (
              <DropdownMenuItem key={field?.id} asChild>
                <FilterDropdownMenuItem
                  icon={field?.icon as any}
                  label={field?.label}
                  isChevron={shouldShowSubMenu}
                  onClick={e => handleClick(field, shouldShowSubMenu, e)}
                />
              </DropdownMenuItem>
            );
          })}

          {isSubmenuAction && (
            <>
              <DropdownMenuItem>
                <FilterDropdownMenuItem
                  icon="IconApps"
                  label={`Any ${getFilterableFieldTypeLabel(currentField?.type as any)} field`}
                />
              </DropdownMenuItem>

              {options?.map((option) => {
                const current = getCompositeSubFieldLabel(
                  currentField?.type as any,
                  option,
                );
                return (
                  <DropdownMenuItem key={current} asChild>
                    <FilterDropdownMenuItem
                      key={current}
                      label={current}
                      icon={currentField?.icon as any}
                    />
                  </DropdownMenuItem>
                );
              })}
            </>
          )}

        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MultipleFiltersDropdownContent;
