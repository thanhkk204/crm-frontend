'use client';
import type { ViewFilterOperand } from '@/types/views';
import SelectScrollFilterOperands from '@/components/selects-scroll/select-scoll-filter-operands';
import { DropdownMenuLabel } from '@/components/shadcn-ui/dropdown-menu';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';

const ObjectFilterDropdownOperandDropdown = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();

  return (
    <DropdownMenuLabel className="p-1">
      <SelectScrollFilterOperands
        selected={applyOneRecordFilter?.operand}
        options={applyOneRecordFilter?.operands}
        onChangeSelected={selected =>
          handleSetApplyRecordFilter?.({
            operand: selected as ViewFilterOperand,
          })}
      />
    </DropdownMenuLabel>
  );
};

export default ObjectFilterDropdownOperandDropdown;
