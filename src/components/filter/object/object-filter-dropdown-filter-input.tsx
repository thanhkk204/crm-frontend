'use client';
import { DATE_FILTER_TYPES } from '@/constants/date-filter-types';
import { NUMBER_FILTER_TYPES } from '@/constants/number-filter-types';
import { TEXT_FILTER_TYPES } from '@/constants/text-filter-types';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { ViewFilterOperand } from '@/types/views';
import { isFieldActor } from '@/utils/fields/guards/is-field-actor';
import { isFieldBoolean } from '@/utils/fields/guards/is-field-boolean';
import { isFieldMultiSelect } from '@/utils/fields/guards/is-field-multi-select';
import { isFieldRating } from '@/utils/fields/guards/is-field-rating';
import { isFieldRelation } from '@/utils/fields/guards/is-field-relation';
import { isFieldSelect } from '@/utils/fields/guards/is-field-select';
import { isFilterOnActorSourceSubField } from '@/utils/multiple-objects/is-filter-on-actor-source-subfield';
import ObjectFilterDropdownBooleanSelect from './select-types/object-filter-dropdown-boolean-select';
import ObjectFilterDropdownDateInput from './select-types/object-filter-dropdown-date-input';
import ObjectFilterDropdownOptionSelect from './select-types/object-filter-dropdown-option-select';
import ObjectFilterDropdownRatingInput from './select-types/object-filter-dropdown-rating-input';
import ObjectFilterDropdownRecordSelect from './select-types/object-filter-dropdown-record-select';
import ObjectFilterDropdownSourceSelect from './select-types/object-filter-dropdown-source-select';
import ObjectFilterDropdownTextInput from './select-types/object-filter-dropdown-text-input';

const ObjectFilterDropdownFilterInput = () => {
  const { applyOneRecordFilter } = useApplyOneRecordFilterProvider();
  const currentField = applyOneRecordFilter?.field;
  const type = currentField?.type as any;
  const operand = applyOneRecordFilter?.operand ?? '';

  const isConfigurable
    = operand
      && [
        ViewFilterOperand.Is,
        ViewFilterOperand.IsNotNull,
        ViewFilterOperand.IsNot,
        ViewFilterOperand.LessThan,
        ViewFilterOperand.GreaterThan,
        ViewFilterOperand.IsBefore,
        ViewFilterOperand.IsAfter,
        ViewFilterOperand.Contains,
        ViewFilterOperand.DoesNotContain,
        ViewFilterOperand.IsRelative,
      ].includes(operand);

  const isActorSourceCompositeFilter = isFilterOnActorSourceSubField(
    applyOneRecordFilter?.subFieldName,
  );

  return (
    <>
      {isConfigurable && operand && (
        <div className="p-1 border-t">
          {TEXT_FILTER_TYPES.includes(type) && (
            <ObjectFilterDropdownTextInput />
          )}
          {NUMBER_FILTER_TYPES.includes(type) && (
            <ObjectFilterDropdownTextInput />
          )}
          {isFieldRating({ type }) && <ObjectFilterDropdownRatingInput />}
          {DATE_FILTER_TYPES.includes(type) && (
            <ObjectFilterDropdownDateInput />
          )}
          {isFieldRelation({ type }) && (
            <>
              <ObjectFilterDropdownRecordSelect />
            </>
          )}
          {isFieldActor({ type }) && (
            <>
              {isActorSourceCompositeFilter
                ? (
                    <ObjectFilterDropdownSourceSelect />
                  )
                : (
                    <ObjectFilterDropdownTextInput />
                  )}
            </>
          )}
          {(isFieldSelect({ type }) || isFieldMultiSelect({ type })) && (
            <ObjectFilterDropdownOptionSelect />
          )}
          {isFieldBoolean({ type }) && <ObjectFilterDropdownBooleanSelect />}
        </div>
      )}
    </>
  );
};

export default ObjectFilterDropdownFilterInput;
