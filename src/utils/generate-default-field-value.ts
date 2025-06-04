import type { FieldMetadataItem } from '@/types/graphql';
import { FieldMetadataType } from '@/generated-metadata/graphql';

type GenerateEmptyFieldValueArgs = {
  fieldMetadataItem: Pick<FieldMetadataItem, 'defaultValue' | 'type'>;
};

export const generateEmptyFieldValue = ({
  fieldMetadataItem,
}: GenerateEmptyFieldValueArgs) => {
  switch (fieldMetadataItem.type) {
    case FieldMetadataType.TEXT:
    case FieldMetadataType.UUID:
      return '';
    case FieldMetadataType.NUMBER:
    case FieldMetadataType.NUMERIC:
      return null;
    case FieldMetadataType.BOOLEAN:
      return false;
    case FieldMetadataType.DATE:
    case FieldMetadataType.DATE_TIME:
      return null;
    case FieldMetadataType.RELATION:
      return null;
    case FieldMetadataType.CURRENCY:
      return { amountMicros: null, currencyCode: 'USD' };
    case FieldMetadataType.LINKS:
      return { primaryLinkUrl: '', values: [] };
    case FieldMetadataType.MULTI_SELECT:
    case FieldMetadataType.SELECT:
      return null;
    case FieldMetadataType.RATING:
      return 0;
    case FieldMetadataType.FULL_NAME:
      return { firstName: '', lastName: '' };
    case FieldMetadataType.EMAILS:
      return { primaryEmail: '', emailAddresses: [] };
    case FieldMetadataType.PHONES:
      return { primaryPhoneNumber: '', phoneNumbers: [] };
    case FieldMetadataType.ADDRESS:
      return {
        addressStreet1: '',
        addressStreet2: '',
        addressCity: '',
        addressState: '',
        addressPostcode: '',
        addressCountry: '',
      };
    case FieldMetadataType.RICH_TEXT:
    case FieldMetadataType.RICH_TEXT_V2:
      return { markdown: '' };
    default:
      return null;
  }
};

// export const generateDefaultFieldValue = ({
//   fieldMetadataItem,
// }: GenerateEmptyFieldValueArgs) => {
//   const defaultValue = isFieldValueEmpty({
//     fieldValue: fieldMetadataItem.defaultValue,
//     fieldDefinition: fieldMetadataItem,
//   })
//     ? generateEmptyFieldValue({
//         fieldMetadataItem,
//       })
//     : stripSimpleQuotesFromString(fieldMetadataItem.defaultValue);

//   switch (defaultValue) {
//     case 'uuid':
//       return v4();
//     case 'now':
//       return new Date().toISOString();
//     default:
//       return defaultValue;
//   }
// };
