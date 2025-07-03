import type { FieldDefinition } from '@/types/record-fields/FieldDefinition';
import type { FieldMetadata } from '@/types/record-fields/FieldMetadata';
import { isArray, isNonEmptyArray, isString } from '@sniptt/guards';
import { isFieldActor } from '../fields/guards/is-field-actor';
import { isFieldActorValue } from '../fields/guards/is-field-actor-value';
import { isFieldAddress } from '../fields/guards/is-field-address';
import { isFieldAddressValue } from '../fields/guards/is-field-address-value';
import { isFieldArray } from '../fields/guards/is-field-array';
import { isFieldArrayValue } from '../fields/guards/is-field-array-value';
import { isFieldBoolean } from '../fields/guards/is-field-boolean';
import { isFieldCurrency } from '../fields/guards/is-field-currency';
import { isFieldCurrencyValue } from '../fields/guards/is-field-currency-value';
import { isFieldDate } from '../fields/guards/is-field-date';
import { isFieldDateTime } from '../fields/guards/is-field-date-time';
import { isFieldEmails } from '../fields/guards/is-field-emails';
import { isFieldEmailsValue } from '../fields/guards/is-field-emails-value';
import { isFieldFullName } from '../fields/guards/is-field-fullname';
import { isFieldFullNameValue } from '../fields/guards/is-field-fullname-value';
import { isFieldLinks } from '../fields/guards/is-field-links';
import { isFieldLinksValue } from '../fields/guards/is-field-links-value';
import { isFieldMultiSelect } from '../fields/guards/is-field-multi-select';
import { isFieldMultiSelectValue } from '../fields/guards/is-field-multi-select-value';
import { isFieldNumber } from '../fields/guards/is-field-number';
import { isFieldPhones } from '../fields/guards/is-field-phones';
import { isFieldPhonesValue } from '../fields/guards/is-field-phones-value';
import { isFieldPosition } from '../fields/guards/is-field-position';
import { isFieldRating } from '../fields/guards/is-field-rating';
import { isFieldRawJson } from '../fields/guards/is-field-raw-json';
import { isFieldRelation } from '../fields/guards/is-field-relation';
import { isFieldRichTextV2 } from '../fields/guards/is-field-rich-text-v2';
import { isFieldRichText } from '../fields/guards/is-field-rich-text-v2-value';
import { isFieldRichTextV2Value } from '../fields/guards/is-field-rich-text-value-v2';
import { isFieldSelect } from '../fields/guards/is-field-select';
import { isFieldSelectValue } from '../fields/guards/is-field-select-value';
import { isFieldText } from '../fields/guards/is-field-text';
import { isFieldTsVector } from '../fields/guards/is-field-ts-vector-value-value';
import { isFieldUuid } from '../fields/guards/is-field-uuid';
import { isDefined } from '../isDefined';
import { stripSimpleQuotesFromString } from '../string/stripSimpleQuotesFromString';

const isValueEmpty = (value: unknown) =>
  !isDefined(value)
  || (isString(value) && stripSimpleQuotesFromString(value) === '');

export const isFieldValueEmpty = ({
  fieldDefinition,
  fieldValue,
  selectOptionValues,
}: {
  fieldDefinition: Pick<FieldDefinition<FieldMetadata>, 'type'>;
  fieldValue: unknown;
  selectOptionValues?: string[];
}) => {
  if (
    isFieldUuid(fieldDefinition)
    || isFieldText(fieldDefinition)
    || isFieldDateTime(fieldDefinition)
    || isFieldDate(fieldDefinition)
    || isFieldNumber(fieldDefinition)
    || isFieldRating(fieldDefinition)
    || isFieldBoolean(fieldDefinition)
    || isFieldRawJson(fieldDefinition)
    || isFieldRichText(fieldDefinition)
    || isFieldPosition(fieldDefinition)
  ) {
    return isValueEmpty(fieldValue);
  }

  if (isFieldSelect(fieldDefinition)) {
    return (
      !isFieldSelectValue(fieldValue, selectOptionValues)
      || !isDefined(fieldValue)
    );
  }

  if (isFieldRelation(fieldDefinition)) {
    if (isArray(fieldValue)) {
      return !isNonEmptyArray(fieldValue);
    }
    return isValueEmpty(fieldValue);
  }

  if (isFieldMultiSelect(fieldDefinition) || isFieldArray(fieldDefinition)) {
    return (
      !isFieldArrayValue(fieldValue)
      || !isFieldMultiSelectValue(fieldValue, selectOptionValues)
      || !isDefined(fieldValue)
      || !isNonEmptyArray(fieldValue)
    );
  }

  if (isFieldCurrency(fieldDefinition)) {
    return (
      !isFieldCurrencyValue(fieldValue)
      || isValueEmpty(fieldValue?.amountMicros)
    );
  }

  if (isFieldFullName(fieldDefinition)) {
    return (
      !isFieldFullNameValue(fieldValue)
      || (isValueEmpty(fieldValue?.firstName)
        && isValueEmpty(fieldValue?.lastName))
    );
  }

  if (isFieldAddress(fieldDefinition)) {
    return (
      !isFieldAddressValue(fieldValue)
      || (isValueEmpty(fieldValue?.addressStreet1)
        && isValueEmpty(fieldValue?.addressStreet2)
        && isValueEmpty(fieldValue?.addressCity)
        && isValueEmpty(fieldValue?.addressState)
        && isValueEmpty(fieldValue?.addressPostcode)
        && isValueEmpty(fieldValue?.addressCountry))
    );
  }

  if (isFieldLinks(fieldDefinition)) {
    return (
      !isFieldLinksValue(fieldValue) || isValueEmpty(fieldValue.primaryLinkUrl)
    );
  }

  if (isFieldActor(fieldDefinition)) {
    return !isFieldActorValue(fieldValue) || isValueEmpty(fieldValue.name);
  }

  if (isFieldEmails(fieldDefinition)) {
    return (
      !isFieldEmailsValue(fieldValue) || isValueEmpty(fieldValue.primaryEmail)
    );
  }

  if (isFieldPhones(fieldDefinition)) {
    return (
      !isFieldPhonesValue(fieldValue)
      || isValueEmpty(fieldValue.primaryPhoneNumber)
    );
  }

  if (isFieldTsVector(fieldDefinition)) {
    return false;
  }

  if (isFieldRichTextV2(fieldDefinition)) {
    return (
      !isFieldRichTextV2Value(fieldValue) || isValueEmpty(fieldValue?.markdown)
    );
  }

  throw new Error(
    `Entity field type not supported in isFieldValueEmpty : ${fieldDefinition.type}}`,
  );
};
