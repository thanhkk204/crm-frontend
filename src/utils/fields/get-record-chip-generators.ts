import type {
  ChipGeneratorPerObjectNameSingularPerFieldName,
  IdentifierChipGeneratorPerObject,
} from '@/types/fields/identifier-chip';
import type { RecordChipData } from '@/types/fields/record-chip-data';
import type { ObjectMetadataItem, ObjectRecord } from '@/types/graphql';
import { FieldMetadataType } from '@/generated/graphql';
import { getAvatarType } from '@/helpers/object-metadata/get-avatar-type';
import { getAvatarUrl } from '@/helpers/object-metadata/get-avatar-url';
import { getLabelIdentifierFieldMetadataItem } from '@/helpers/object-metadata/get-label-identifier-field-metadata-item';
import { getLabelIdentifierFieldValue } from '@/helpers/object-metadata/get-label-identifier-field-value';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';
import { isDefined } from '../isDefined';
import { isFieldIdentifierDisplay } from './is-field-identifier-display';

export const getRecordChipGenerators = (
  objectMetadataItems: ObjectMetadataItem[],
) => {
  const chipGeneratorPerObjectPerField: ChipGeneratorPerObjectNameSingularPerFieldName
    = {};

  const identifierChipGeneratorPerObject: IdentifierChipGeneratorPerObject = {};

  for (const objectMetadataItem of objectMetadataItems) {
    const labelIdentifierFieldMetadataItem
      = getLabelIdentifierFieldMetadataItem(objectMetadataItem);
    const generatorPerField = Object.fromEntries<
      (record: ObjectRecord) => RecordChipData
    >(
        objectMetadataItem.fields
          .filter(
            fieldMetadataItem =>
              labelIdentifierFieldMetadataItem?.id === fieldMetadataItem.id
              || fieldMetadataItem.type === FieldMetadataType.RELATION
              || isFieldIdentifierDisplay(
                fieldMetadataItem,
                isLabelIdentifierField({
                  fieldMetadataItem,
                  objectMetadataItem,
                }),
              ),
          )
          .map((fieldMetadataItem) => {
            const isLabelIdentifier
            = labelIdentifierFieldMetadataItem?.id === fieldMetadataItem.id;

            const currentObjectNameSingular = objectMetadataItem.nameSingular;
            const fieldObjectNameSingular
            = fieldMetadataItem.relation?.targetObjectMetadata.nameSingular
              ?? undefined;

            const objectNameSingularToFind = isLabelIdentifier
              ? currentObjectNameSingular
              : fieldObjectNameSingular;

            const objectMetadataItemToUse = objectMetadataItems.find(
              objectMetadataItem =>
                objectMetadataItem.nameSingular === objectNameSingularToFind,
            );

            if (
              !isDefined(objectMetadataItemToUse)
              || !isDefined(objectNameSingularToFind)
            ) {
              return ['', () => ({}) as any];
            }

            const labelIdentifierFieldMetadataItemToUse
            = getLabelIdentifierFieldMetadataItem(objectMetadataItemToUse);

            const imageIdentifierFieldMetadataToUse
            = objectMetadataItemToUse.fields.find(
              field =>
                field.id
                === objectMetadataItemToUse.imageIdentifierFieldMetadataId,
            );

            const avatarType = getAvatarType(objectNameSingularToFind);

            return [
              fieldMetadataItem.name,
              (record: ObjectRecord) =>
              ({
                recordId: record?.id,
                name: getLabelIdentifierFieldValue(
                  record,
                  labelIdentifierFieldMetadataItemToUse,
                  objectMetadataItemToUse.nameSingular,
                ),
                avatarUrl: getAvatarUrl(
                  objectMetadataItemToUse.nameSingular,
                  record,
                  imageIdentifierFieldMetadataToUse,
                ),
                avatarType,
                isLabelIdentifier,
                objectNameSingular: objectNameSingularToFind,
              }) satisfies RecordChipData,
            ];
          }),
        );

    chipGeneratorPerObjectPerField[objectMetadataItem.nameSingular]
      = generatorPerField;

    if (isDefined(labelIdentifierFieldMetadataItem)) {
      identifierChipGeneratorPerObject[objectMetadataItem.nameSingular]
        = chipGeneratorPerObjectPerField[objectMetadataItem.nameSingular]?.[
          labelIdentifierFieldMetadataItem.name
        ];
    }
  }

  return {
    chipGeneratorPerObjectPerField,
    identifierChipGeneratorPerObject,
  };
};
