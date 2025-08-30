// Define field data types based on twenty-front FieldMetadata.ts
// TODO: Refine these types based on your actual backend data and centralize them properly

export type PhoneRecord = {
  number: string;
  callingCode: string;
  countryCode: string;
};

export type FieldEmailsValue = {
  primaryEmail?: string;
  additionalEmails?: string[] | null;
};
export type FieldFullNameValue = {
  firstName?: string;
  lastName?: string;
  middleName?: string;
};
export type FieldPhonesValue = {
  primaryPhoneNumber?: string;
  primaryPhoneCallingCode?: string;
  primaryPhoneCountryCode?: string;
  additionalPhones?: PhoneRecord[] | null;
};
export type FieldLinksValue = {
  primaryLinkUrl?: string;
  primaryLinkLabel?: string;
  secondaryLinks?: Array<{ label: string; url: string }> | null;
};
export type FieldAddressValue = {
  addressStreet1?: string;
  addressStreet2?: string;
  addressCity?: string;
  addressState?: string;
  addressPostcode?: string;
  addressCountry?: string;
};
export type FieldActorValue = {
  name?: string;
  workspaceMemberId?: string;
  workspaceMember?: {
    name?: {
      firstName?: string;
      lastName?: string;
    };
  };
};
export type FieldRelationValue<T> = T; // Simplified for now
export type FieldCurrencyValue = {
  amountMicros?: number | null;
  currencyCode?: string;
};
export type FieldBooleanValue = boolean;
export type FieldDateTimeValue = string | null;
export type FieldDateValue = string | null;
export type FieldNumberValue = number | null; // Could be number or string depending on precision
export type FieldJsonValue = any; // Simplified for now
export type FieldRichTextV2Value = any; // Simplified for now
export type FieldRichTextValue = any; // Simplified for now
export type FieldUUidValue = string;
export type FieldTextValue = string;
