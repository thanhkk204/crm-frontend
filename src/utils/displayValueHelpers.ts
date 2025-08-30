import type {
  FieldActorValue,
  FieldAddressValue,
  FieldBooleanValue,
  FieldCurrencyValue,
  FieldDateTimeValue,
  FieldDateValue,
  FieldEmailsValue,
  FieldFullNameValue,
  FieldJsonValue,
  FieldLinksValue,
  FieldNumberValue,
  FieldPhonesValue,
  FieldRelationValue,
  FieldRichTextV2Value,
  FieldRichTextValue,
  FieldTextValue,
  FieldUUidValue,
  PhoneRecord,
} from '@/types/fieldDataTypes';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { FieldMetadataItem } from '@/types/graphql/object-metadata/field-metadata-item';

type DisplayValue = string | Array<{ label: string; isPrimary?: boolean }>;

export const getDisplayValue = (
  value: any,
  fieldType: string,
  fieldMetadataItem: FieldMetadataItem,
  objectMetadataItem: ObjectMetadataItem,
): DisplayValue => {
  if (value === null || value === undefined) {
    return '';
  }

  // Handle different field types for display
  switch (fieldType) {
    case 'BOOLEAN': {
      const booleanValue = value as FieldBooleanValue;
      return booleanValue ? 'Yes' : 'No';
    }

    case 'CURRENCY': {
      const currencyValue = value as FieldCurrencyValue;
      if (
        currencyValue
        && currencyValue.amountMicros !== null
        && currencyValue.amountMicros !== undefined
      ) {
        const amount = currencyValue.amountMicros / 1000000;
        const currencyCode = currencyValue.currencyCode || '';
        return `${currencyCode} ${amount.toFixed(2)}`;
      }
      return '';
    }

    case 'DATE':
    case 'DATE_TIME': {
      const dateValue = value as FieldDateValue | FieldDateTimeValue;
      try {
        if (dateValue === null) {
          return '';
        }
        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) {
          return '';
        }
        return date.toLocaleString();
      } catch {
        return '';
      }
    }

    case 'EMAILS': {
      const emailsValue = value as FieldEmailsValue;
      const emailDisplayParts: Array<{ label: string; isPrimary?: boolean }>
        = [];

      if (emailsValue.primaryEmail) {
        emailDisplayParts.push({
          label: emailsValue.primaryEmail,
          isPrimary: true,
        });
      }

      if (emailsValue.additionalEmails?.length) {
        emailDisplayParts.push(
          ...emailsValue.additionalEmails.map(email => ({ label: email })),
        );
      }

      return emailDisplayParts;
    }

    case 'FULL_NAME': {
      const nameValue = value as FieldFullNameValue;
      const nameParts = [nameValue.firstName, nameValue.lastName].filter(
        Boolean,
      );
      return nameParts.join(' ');
    }

    case 'PHONES': {
      const phonesValue = value as FieldPhonesValue;
      const phoneDisplayParts: Array<{ label: string; isPrimary?: boolean }>
        = [];

      if (phonesValue.primaryPhoneNumber) {
        const callingCode
          = phonesValue.primaryPhoneCallingCode
            || phonesValue.primaryPhoneCountryCode
            || '+84';
        const phoneNumber = `${callingCode}${phonesValue.primaryPhoneNumber}`;
        phoneDisplayParts.push({ label: phoneNumber, isPrimary: true });
      }

      if (phonesValue.additionalPhones?.length) {
        phoneDisplayParts.push(
          ...phonesValue.additionalPhones.map((phone: PhoneRecord) => {
            const phoneNumber = `${phone.callingCode || phone.countryCode || '+84'}${phone.number}`;
            return { label: phoneNumber };
          }),
        );
      }

      return phoneDisplayParts;
    }

    case 'LINKS': {
      const linksValue = value as FieldLinksValue;
      const linkDisplayParts: Array<{ label: string; isPrimary?: boolean }>
        = [];

      if (linksValue.primaryLinkUrl) {
        const label = linksValue.primaryLinkLabel || linksValue.primaryLinkUrl;
        linkDisplayParts.push({ label, isPrimary: true });
      }

      if (linksValue.secondaryLinks?.length) {
        linkDisplayParts.push(
          ...linksValue.secondaryLinks.map(
            (link: { label: string; url: string }) => ({
              label: link.label || link.url,
            }),
          ),
        );
      }

      return linkDisplayParts;
    }

    case 'ADDRESS': {
      const addressValue = value as FieldAddressValue;
      const addressParts = [
        addressValue.addressStreet1,
        addressValue.addressStreet2,
        addressValue.addressCity,
        addressValue.addressState,
        addressValue.addressPostcode,
        addressValue.addressCountry,
      ].filter(Boolean);

      return addressParts.join(', ');
    }

    case 'ACTOR': {
      const actorValue = value as FieldActorValue;
      if (actorValue.workspaceMember?.name) {
        const { firstName, lastName } = actorValue.workspaceMember.name;
        const nameParts = [firstName, lastName].filter(Boolean);
        if (nameParts.length > 0) {
          return nameParts.join(' ');
        }
      }
      return actorValue.name || '';
    }

    case 'RELATION': {
      const relationValue = value as FieldRelationValue<any>;
      if (Array.isArray(relationValue)) {
        const displayNames = relationValue
          .map((record) => {
            const label
              = record.name
                || record.label
                || record.displayName
                || record.firstName
                || record.lastName
                || record.id
                || '';
            return { label };
          })
          .filter(Boolean);

        return displayNames;
      } else if (relationValue && typeof relationValue === 'object') {
        const label
          = relationValue.name
            || relationValue.label
            || relationValue.displayName
            || relationValue.firstName
            || relationValue.lastName
            || relationValue.id
            || '';
        return [{ label }];
      }
      return String(value);
    }

    case 'SELECT':
    case 'MULTI_SELECT': {
      const fieldDefinition = objectMetadataItem.fields.find(
        f => f.name === fieldMetadataItem.name,
      );
      const selectValue = value as string | string[] | null;

      if (
        fieldDefinition?.options
        && (fieldType === 'SELECT'
          || (fieldType === 'MULTI_SELECT' && Array.isArray(selectValue)))
      ) {
        const selectedOptions = Array.isArray(selectValue)
          ? selectValue
          : selectValue !== null
            ? [selectValue]
            : [];
        const selectedLabels = selectedOptions.map((itemValue) => {
          const selectedOption = fieldDefinition.options!.find(
            option => option.value === itemValue,
          );
          const label = selectedOption?.label || String(itemValue);
          return { label };
        });

        return selectedLabels;
      }
      return String(selectValue);
    }

    case 'RAW_JSON':
    case 'RICH_TEXT':
    case 'RICH_TEXT_V2': {
      const jsonValue = value as
        | FieldJsonValue
        | FieldRichTextV2Value
        | FieldRichTextValue;
      if (jsonValue && typeof jsonValue === 'object') {
        try {
          return JSON.stringify(jsonValue, null, 2);
        } catch {
          return String(jsonValue);
        }
      }
      return String(jsonValue);
    }

    case 'TEXT': {
      const textValue = value as FieldTextValue;
      return String(textValue);
    }

    case 'NUMBER':
    case 'NUMERIC': {
      const numberValue = value as FieldNumberValue;
      return String(numberValue);
    }

    case 'UUID': {
      const uuidValue = value as FieldUUidValue;
      return String(uuidValue);
    }

    default: {
      if (typeof value === 'object' && value !== null) {
        try {
          return JSON.stringify(value, null, 2);
        } catch {
          return String(value);
        }
      }
      return String(value);
    }
  }
};
