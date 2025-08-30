'use client';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';

const ObjectFilterDropdownTextInput = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();

  return (
    <InputDebouncedField
      placeholder={applyOneRecordFilter?.field?.label ?? ''}
      className="border-0 shadow-none h-8 px-2"
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus
      value={applyOneRecordFilter?.displayValue ?? ''}
      onValueChange={(value) => {
        handleSetApplyRecordFilter?.({
          displayValue: value ?? '',
          value: value ?? '',
        });
      }}
      timer={300}
    />
  );
};

export default ObjectFilterDropdownTextInput;
