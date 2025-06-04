'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import { generateId } from '../../utils/record/generateId';

export type CreateRecordFactoryProps = {
  objectMetadataItem: ObjectMetadataItem;
};

/**
 * Creates a factory function for generating empty records with proper field initialization
 */
export const createRecordFactory = ({
  objectMetadataItem,
}: CreateRecordFactoryProps) => {
  const createEmptyRecord = (): RecordGqlNode => {
    const emptyRecord: Record<string, any> = {
      id: generateId(), // Generate a temporary ID for the new record
      __typename: objectMetadataItem.nameSingular,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Initialize each field with appropriate default values based on field type
    objectMetadataItem.fields
      .filter(field => field.isActive && !field.isSystem)
      .forEach((field) => {
        switch (field.type) {
          case 'TEXT':
          case 'UUID':
            emptyRecord[field.name] = '';
            break;
          case 'NUMBER':
          case 'NUMERIC':
          case 'CURRENCY':
          case 'RATING':
          case 'POSITION':
            emptyRecord[field.name] = null;
            break;
          case 'BOOLEAN':
            emptyRecord[field.name] = false;
            break;
          case 'DATE':
          case 'DATE_TIME':
            emptyRecord[field.name] = null;
            break;
          case 'SELECT':
          case 'MULTI_SELECT':
            emptyRecord[field.name] = null;
            break;
          case 'RELATION':
            emptyRecord[field.name] = null;
            break;
          case 'EMAILS':
            emptyRecord[field.name] = {
              primaryEmail: '',
              additionalEmails: [],
            };
            break;
          case 'PHONES':
            emptyRecord[field.name] = {
              primaryPhoneNumber: '',
              primaryPhoneCallingCode: '+84',
              primaryPhoneCountryCode: '',
              additionalPhones: [],
            };
            break;
          case 'LINKS':
            emptyRecord[field.name] = {
              primaryLinkUrl: '',
              primaryLinkLabel: '',
              secondaryLinks: [],
            };
            break;
          case 'ADDRESS':
            emptyRecord[field.name] = {
              addressStreet1: '',
              addressStreet2: '',
              addressCity: '',
              addressState: '',
              addressPostcode: '',
              addressCountry: '',
              addressLat: null,
              addressLng: null,
            };
            break;
          case 'FULL_NAME':
            emptyRecord[field.name] = {
              firstName: '',
              lastName: '',
            };
            break;
          case 'ACTOR':
            emptyRecord[field.name] = null;
            break;
          case 'RAW_JSON':
          case 'ARRAY':
          case 'RICH_TEXT':
          case 'RICH_TEXT_V2':
          case 'TS_VECTOR':
            emptyRecord[field.name] = null;
            break;
          default:
            emptyRecord[field.name] = null;
        }
      });

    return emptyRecord as RecordGqlNode;
  };

  return {
    createEmptyRecord,
  };
};
