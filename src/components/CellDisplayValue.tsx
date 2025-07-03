import type { ObjectMetadataItem } from '@/types/graphql';
import type { FieldMetadataItem } from '@/types/graphql/object-metadata/field-metadata-item';

import ChipGroup from '@/components/ui/ChipGroup';
import { getDisplayValue } from '@/utils/displayValueHelpers';
import React from 'react';
import { useRecordFieldValue } from '../contexts/RecordDataContext';
// Import the specific field value types from twenty-front FieldMetadata.ts
// TODO: Consider creating equivalent types in your project if you don't want to depend directly on twenty-front types
// Define equivalent types locally based on FieldMetadata.ts for now
// TODO: Centralize these types in your project
// type PhoneRecord = {
//   number: string;
//   callingCode: string;
//   countryCode: string;
// };

// type FieldEmailsValue = { primaryEmail?: string; additionalEmails?: string[] | null };
// type FieldFullNameValue = { firstName?: string; lastName?: string; middleName?: string };
// type FieldPhonesValue = {
//   primaryPhoneNumber?: string;
//   primaryPhoneCallingCode?: string;
//   primaryPhoneCountryCode?: string;
//   additionalPhones?: PhoneRecord[] | null;
// };
// type FieldLinksValue = {
//   primaryLinkUrl?: string;
//   primaryLinkLabel?: string;
//   secondaryLinks?: Array<{ label: string; url: string }> | null;
// };
// type FieldAddressValue = {
//   addressStreet1?: string;
//   addressStreet2?: string;
//   addressCity?: string;
//   addressState?: string;
//   addressPostcode?: string;
//   addressCountry?: string;
// };
// type FieldActorValue = {
//   name?: string;
//   workspaceMemberId?: string;
//   workspaceMember?: {
//     name?: {
//       firstName?: string;
//       lastName?: string;
//     };
//   };
// };
// type FieldRelationValue<T> = T; // Simplified for now
// type FieldCurrencyValue = { amountMicros?: number | null; currencyCode?: string };
// type FieldBooleanValue = boolean;
// type FieldDateTimeValue = string | null;
// type FieldDateValue = string | null;
// type FieldNumberValue = number | null;
// type FieldJsonValue = any; // Simplified for now
// type FieldRichTextV2Value = any; // Simplified for now
// type FieldRichTextValue = any; // Simplified for now
// type FieldUUidValue = string;
// type FieldTextValue = string;

type CellDisplayValueProps = {
  recordId: string;
  fieldName: string;
  fieldType: string;
  objectMetadataItem: ObjectMetadataItem;
};

const CellDisplayValue: React.FC<CellDisplayValueProps> = ({
  recordId,
  fieldName,
  fieldType,
  objectMetadataItem,
}) => {
  // Use the custom hook to get the field value
  const value = useRecordFieldValue(recordId, fieldName);

  // Use the helper function to get the display value
  const displayValue = getDisplayValue(value, fieldType, { name: fieldName } as FieldMetadataItem, objectMetadataItem);

  // If displayValue is an array, use ChipGroup
  if (Array.isArray(displayValue)) {
    return (
      <div className="min-w-[100px]">
        <ChipGroup items={displayValue} />
      </div>
    );
  }

  // Otherwise, display as string
  return (
    <div className="min-w-[100px]">
      {displayValue}
    </div>
  );
};

export default CellDisplayValue;
