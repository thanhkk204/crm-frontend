import { RatingDisplay } from '@/components/settings/fields/display/rating-display';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { RATING_VALUES } from '@/types/record-fields/FieldMetadata';

const ObjectFilterDropdownRatingInput = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();
  const value = applyOneRecordFilter?.value;
  const newValue = !value ? undefined : RATING_VALUES[+value];
  return (
    <div className="p-1">
      <RatingDisplay
        value={newValue as any}
        onChange={(newValue) => {
          const rating = newValue?.split('_')[1];
          handleSetApplyRecordFilter({
            displayValue: rating,
            value: rating,
          });
        }}
      />
    </div>
  );
};

export default ObjectFilterDropdownRatingInput;
