import type {
  FieldBooleanValue,
  FieldDateTimeValue,
  FieldDateValue,
  FieldJsonValue,
  FieldNumberValue,
  FieldRelationValue,
  FieldTextValue,
  FieldUUidValue,
} from '@/types/fieldDataTypes';
import type {
  SettingsFieldTypeCategoryType,
  SettingsNonCompositeFieldType,
} from '@/types/graphql';
import type {
  FieldArrayValue,
  FieldMultiSelectValue,
  FieldRatingValue,
  FieldSelectValue,
} from '@/types/record-fields/FieldMetadata';
import {
  IconIllustrationArray,
  IconIllustrationCalendarEvent,
  IconIllustrationCalendarTime,
  IconIllustrationJson,
  IconIllustrationNumbers,
  IconIllustrationOneToMany,
  IconIllustrationStar,
  IconIllustrationTag,
  IconIllustrationTags,
  IconIllustrationText,
  IconIllustrationToggle,
  IconIllustrationUid,
} from '@/components/icons';
import { FieldMetadataType } from '@/generated/graphql';

export type SettingsFieldTypeConfig<T> = {
  label: string;
  Icon: any;
  exampleValue?: T;
  category: SettingsFieldTypeCategoryType;
};

type SettingsNonCompositeFieldTypeConfigArray = Record<
  SettingsNonCompositeFieldType,
  SettingsFieldTypeConfig<any>
>;

// TODO: can we derive this from backend definitions ?
export const SETTINGS_NON_COMPOSITE_FIELD_TYPE_CONFIGS: SettingsNonCompositeFieldTypeConfigArray
  = {
    [FieldMetadataType.UUID]: {
      label: 'Unique ID',
      Icon: IconIllustrationUid,
      exampleValue: '00000000-0000-0000-0000-000000000000',
      category: 'Advanced',
    } as const satisfies SettingsFieldTypeConfig<FieldUUidValue>,
    [FieldMetadataType.TEXT]: {
      label: 'Text',
      Icon: IconIllustrationText,
      exampleValue:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum magna enim, dapibus non enim in, lacinia faucibus nunc. Sed interdum ante sed felis facilisis, eget ultricies neque molestie. Mauris auctor, justo eu volutpat cursus, libero erat tempus nulla, non sodales lorem lacus a est.',
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldTextValue>,
    [FieldMetadataType.NUMERIC]: {
      label: 'Numeric',
      Icon: IconIllustrationNumbers,
      exampleValue: 2000,
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldNumberValue>,
    [FieldMetadataType.NUMBER]: {
      label: 'Number',
      Icon: IconIllustrationNumbers,
      exampleValue: 2000,
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldNumberValue>,
    [FieldMetadataType.BOOLEAN]: {
      label: 'True/False',
      Icon: IconIllustrationToggle,
      exampleValue: true,
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldBooleanValue>,
    [FieldMetadataType.DATE_TIME]: {
      label: 'Date and Time',
      Icon: IconIllustrationCalendarTime,
      // exampleValue: DEFAULT_DATE_VALUE.toISOString(),
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldDateTimeValue>,
    [FieldMetadataType.DATE]: {
      label: 'Date',
      Icon: IconIllustrationCalendarEvent,
      // exampleValue: DEFAULT_DATE_VALUE.toISOString(),
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldDateValue>,
    [FieldMetadataType.SELECT]: {
      label: 'Select',
      Icon: IconIllustrationTag,
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldSelectValue>,
    [FieldMetadataType.MULTI_SELECT]: {
      label: 'Multi-select',
      Icon: IconIllustrationTags,
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldMultiSelectValue>,
    [FieldMetadataType.RELATION]: {
      label: 'Relation',
      Icon: IconIllustrationOneToMany,
      category: 'Relation',
    } as const satisfies SettingsFieldTypeConfig<FieldRelationValue<any>>,
    [FieldMetadataType.RATING]: {
      label: 'Rating',
      Icon: IconIllustrationStar,
      exampleValue: 'RATING_3',
      category: 'Basic',
    } as const satisfies SettingsFieldTypeConfig<FieldRatingValue>,
    [FieldMetadataType.RAW_JSON]: {
      label: 'JSON',
      Icon: IconIllustrationJson,
      exampleValue: { key: 'value' },
      category: 'Advanced',
    } as const satisfies SettingsFieldTypeConfig<FieldJsonValue>,
    [FieldMetadataType.ARRAY]: {
      label: 'Array',
      Icon: IconIllustrationArray,
      category: 'Advanced',
      exampleValue: ['value1', 'value2'],
    } as const satisfies SettingsFieldTypeConfig<FieldArrayValue>,
    [FieldMetadataType.VECTOR]: {
      label: '',
      Icon: undefined,
      exampleValue: undefined,
      category: 'Basic',
    },
  };
