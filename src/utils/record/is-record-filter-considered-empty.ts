import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import { ViewFilterOperand } from '@/types/views';
import { isDefined } from '../isDefined';

export const isRecordFilterConsideredEmpty = (
  recordFilter: IApplyOneRecordFilter,
): boolean => {
  const { value, operand } = recordFilter;

  if (
    (!isDefined(value) || value === '')
    && ![
      ViewFilterOperand.IsEmpty,
      ViewFilterOperand.IsNotEmpty,
      ViewFilterOperand.IsInPast,
      ViewFilterOperand.IsInFuture,
      ViewFilterOperand.IsToday,
    ].includes(operand)
  ) {
    return true;
  }

  return false;
};
