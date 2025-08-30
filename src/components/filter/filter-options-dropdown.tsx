'use client';
import ObjectOptionsDropdownViewContentProvider from '@/contexts/object-options-dropdown-view-content-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { cn } from '@/utils/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';
import { FilterDropdownButton } from '../ui/filter-dropdown';
import ObjectOptionsDropdownContent from './options/object-options-dropdown-content';

const FilterOptionsDropDown = () => {
  const { isOpen, onOpenChange } = useDisclosure();

  return (
    <DropdownMenu open={isOpen} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <FilterDropdownButton className={cn(isOpen && 'bg-accent')}>
          Options
        </FilterDropdownButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-52 p-0"
        onCloseAutoFocus={e => e.preventDefault()}
      >
        <ObjectOptionsDropdownViewContentProvider>
          <ObjectOptionsDropdownContent />
        </ObjectOptionsDropdownViewContentProvider>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default FilterOptionsDropDown;
