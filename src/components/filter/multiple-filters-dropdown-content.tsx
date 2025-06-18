'use client';
import type { FieldMetadataItem } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import type { PlayloadHandleClickObjFilter } from './object/object-filter-dropdown-filter-select';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { cn } from '@/utils/cn';
import { useCallback, useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../shadcn-ui/dropdown-menu';
import { FilterDropdownButton } from '../ui/filter-dropdown';
import ObjectFilterDropdownFilterSelect from './object/object-filter-dropdown-filter-select';
import ObjectFilterDropdownFilterSelectCompositeFieldSubMenu from './object/object-filter-dropdown-filter-select-composite-field-submenu';
import ObjectFilterOperandSelectAndInput from './object/object-filter-operand-select-and-input';

type MultipleFiltersDropdownContentProps = {
  fields?: FieldMetadataItem[];
} & PropsWithChildren;

const MultipleFiltersDropdownContent: FC<MultipleFiltersDropdownContentProps> = ({ fields, children }) => {
  const { isOpen, onOpenChange } = useDisclosure();
  const [nameSub, setNameSub] = useState('');
  const [currentField, setCurrentField] = useState<FieldMetadataItem>();
  const [isSubmenuAction, setIsSubmenuAction] = useState(false);
  const [shouldShowFilterInput, setShouldShowFilterInput] = useState(true);

  const handleClick = useCallback(({ field, e, shouldShowSubMenu, nameSub: nameSelectSub }: PlayloadHandleClickObjFilter) => {
    if (shouldShowSubMenu) {
      setIsSubmenuAction(true);
      setShouldShowFilterInput(false);
      setCurrentField(field);
    } else {
      setIsSubmenuAction(false);
      setShouldShowFilterInput(false);
      setNameSub(nameSelectSub ?? '');
    }
    e?.preventDefault();
  }, []);

  const handleBackSubmenu = useCallback(() => {
    setCurrentField(undefined);
    setIsSubmenuAction(false);
    setShouldShowFilterInput(true);
  }, []);

  const handleAnimationEnd = useCallback(() => {
    if (!isOpen) {
      handleBackSubmenu();
    }
  }, [isOpen, handleBackSubmenu]);

  return (
    <DropdownMenu open={isOpen} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <FilterDropdownButton className={cn(isOpen && 'bg-accent')}>{children}</FilterDropdownButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        onAnimationEnd={handleAnimationEnd}
        align="end"
        className="min-w-52 p-0"
        onFocus={e => e.preventDefault()}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
        }}
      >
        {shouldShowFilterInput && (
          <ObjectFilterDropdownFilterSelect
            fields={fields}
            handleClick={handleClick}
          />
        )}
        {isSubmenuAction && (
          <ObjectFilterDropdownFilterSelectCompositeFieldSubMenu
            currentField={currentField}
            handleBackSubmenu={handleBackSubmenu}
            handleClick={handleClick}
          />
        )}
        {!shouldShowFilterInput && !isSubmenuAction
          && <ObjectFilterOperandSelectAndInput currentField={currentField} nameSub={nameSub} />}

      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MultipleFiltersDropdownContent;
