import type { IDefaultFields } from '@/types/fields';
import { FieldMetadataType } from '@/generated/graphql';
import { CurrencyCode } from '@/types/record-fields/CurrencyCode';
import { computeOptionValueFromLabel } from '@/utils/multiple-objects/compute-option-value-from-label.utils';
import { v4 } from 'uuid';

export const defaultFields: IDefaultFields = {
  [FieldMetadataType.ADDRESS]: {
    defaultValue: {
      addressCity: '\'\'',
      addressCountry: '\'Afghanistan\'',
      addressLat: null,
      addressLng: null,
      addressPostcode: '\'\'',
      addressState: '\'\'',
      addressStreet1: '\'\'',
      addressStreet2: '\'\'',
    },
  },
  [FieldMetadataType.BOOLEAN]: {
    defaultValue: true,
  },

  [FieldMetadataType.TEXT]: {
    settings: {
      displayedMaxRows: 1,
    },
  },

  [FieldMetadataType.NUMBER]: {
    settings: {
      decimals: 0,
      type: 'number',
    },
  },

  [FieldMetadataType.DATE_TIME]: {
    settings: {
      displayFormat: 'RELATIVE',
      customUnicodeDateFormat: '',
    },
  },

  [FieldMetadataType.DATE]: {
    settings: {
      displayFormat: 'RELATIVE',
      customUnicodeDateFormat: '',
    },
  },

  [FieldMetadataType.SELECT]: {
    options: [
      {
        color: 'green',
        id: v4(),
        label: 'Option 1',
        position: 0,
        value: computeOptionValueFromLabel('Option 1'),
      },
    ],
    defaultValue: null,
  },

  [FieldMetadataType.MULTI_SELECT]: {
    options: [
      {
        color: 'green',
        id: v4(),
        label: 'Option 1',
        position: 0,
        value: computeOptionValueFromLabel('Option 1'),
      },
    ],
    defaultValue: null,
  },

  [FieldMetadataType.CURRENCY]: {
    defaultValue: {
      currencyCode: CurrencyCode.USD,
    },
  },

  [FieldMetadataType.PHONES]: {
    defaultValue: {
      additionalPhones: null,
      primaryPhoneCallingCode: '\'+1\'',
      primaryPhoneCountryCode: '\'\'',
      primaryPhoneNumber: '\'\'',
    },
  },

  [FieldMetadataType.RELATION]: {

  },
};
