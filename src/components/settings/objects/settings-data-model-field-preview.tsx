import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from './settings-data-model-field-settings-form-card';
import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { isFieldAddress } from '@/utils/fields/guards/is-field-address';
import { isFieldArray } from '@/utils/fields/guards/is-field-array';
import { isFieldBoolean } from '@/utils/fields/guards/is-field-boolean';
import { isFieldCurrency } from '@/utils/fields/guards/is-field-currency';
import { isFieldDate } from '@/utils/fields/guards/is-field-date';
import { isFieldDateTime } from '@/utils/fields/guards/is-field-date-time';
import { isFieldFullName } from '@/utils/fields/guards/is-field-fullname';
import { isFieldLinks } from '@/utils/fields/guards/is-field-links';
import { isFieldMultiSelect } from '@/utils/fields/guards/is-field-multi-select';
import { isFieldNumber } from '@/utils/fields/guards/is-field-number';
import { isFieldRating } from '@/utils/fields/guards/is-field-rating';
import { isFieldRawJson } from '@/utils/fields/guards/is-field-raw-json';
import { isFieldRichTextV2 } from '@/utils/fields/guards/is-field-rich-text-v2';
import { isFieldRichText } from '@/utils/fields/guards/is-field-rich-text-v2-value';
import { isFieldSelect } from '@/utils/fields/guards/is-field-select';
import { isFieldText } from '@/utils/fields/guards/is-field-text';
import { isFieldUuid } from '@/utils/fields/guards/is-field-uuid';
import { isFieldIdentifierDisplay } from '@/utils/fields/is-field-identifier-display';
import AddressFieldDisplay from '../fields/display-fields/address-field-display';
import { ArrayFieldDisplay } from '../fields/display-fields/array-field-display';
import { BooleanFieldDisplay } from '../fields/display-fields/boolean-field-display';
import ChipFieldDisplay from '../fields/display-fields/chip-field-display';
import { CurrencyFieldDisplay } from '../fields/display-fields/currency-field-display';
import { DateFieldDisplay } from '../fields/display-fields/date-field-display';
import { DateTimeFieldDisplay } from '../fields/display-fields/date-time-field-display';
import { FullNameFieldDisplay } from '../fields/display-fields/fullname-field-display';
import { JsonFieldDisplay } from '../fields/display-fields/json-field-display';
import { LinksFieldDisplay } from '../fields/display-fields/links-field-display';
import { MultiSelectFieldDisplay } from '../fields/display-fields/multi-select-field-display';
import { NumberFieldDisplay } from '../fields/display-fields/number-field-display';
import { RatingFieldDisplay } from '../fields/display-fields/rating-field-display';
import { RichTextFieldDisplay } from '../fields/display-fields/rich-text-field-display';
import { RichTextV2FieldDisplay } from '../fields/display-fields/rich-text-v2-field-display';
import { SelectFieldDisplay } from '../fields/display-fields/select-field-display';
import TextFieldDisplay from '../fields/display-fields/text-field-display';
import { UuidFieldDisplay } from '../fields/display-fields/uuid-field-display';

type SettingsDataModelFieldPreviewFormProps = Pick<
  SettingsDataModelFieldSettingsFormCardProps,
  'fieldMetadataItem' | 'objectMetadataItem'
> & {};

const SettingsDataModelFieldPreviewForm: FC<
  SettingsDataModelFieldPreviewFormProps
> = () => {
  const { fieldDefinition, isLabelIdentifier }
    = useFieldObjectSettingProvider();
  const type = fieldDefinition?.type;
  const isChipDisplay = isFieldIdentifierDisplay(
    fieldDefinition,
    isLabelIdentifier,
  );

  return (
    <>
      {isChipDisplay
        ? (
            <ChipFieldDisplay fieldDefinition={fieldDefinition} />
          )
        : (
            <>
              {isFieldBoolean({ type }) && (
                <BooleanFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldAddress({ type }) && (
                <AddressFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldCurrency({ type }) && (
                <CurrencyFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldText({ type }) && (
                <TextFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldDate({ type }) && (
                <DateFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldDateTime({ type }) && (
                <DateTimeFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldFullName({ type }) && (
                <FullNameFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldRawJson({ type }) && (
                <JsonFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldNumber({ type }) && (
                <NumberFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldRichText({ type }) && (
                <RichTextFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldRichTextV2({ type }) && (
                <RichTextV2FieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldUuid({ type }) && (
                <UuidFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldArray({ type }) && (
                <ArrayFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldLinks({ type }) && (
                <LinksFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldRating({ type }) && (
                <RatingFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldSelect({ type }) && (
                <SelectFieldDisplay fieldDefinition={fieldDefinition} />
              )}
              {isFieldMultiSelect({ type }) && (
                <MultiSelectFieldDisplay fieldDefinition={fieldDefinition} />
              )}
            </>
          )}
    </>
  );
};

export default SettingsDataModelFieldPreviewForm;
