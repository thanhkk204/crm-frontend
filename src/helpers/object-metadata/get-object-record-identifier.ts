import type {
  ObjectMetadataItem,
  ObjectRecord,
  ObjectRecordIdentifier,
} from '@/types/graphql';
import { getAvatarType } from './get-avatar-type';
import { getAvatarUrl } from './get-avatar-url';
import { getLabelIdentifierFieldMetadataItem } from './get-label-identifier-field-metadata-item';
import { getLabelIdentifierFieldValue } from './get-label-identifier-field-value';
import { getLinkToShowPage } from './get-link-to-show-page';

export const getObjectRecordIdentifier = ({
  objectMetadataItem,
  record,
}: {
  objectMetadataItem: Pick<
    ObjectMetadataItem,
    | 'fields'
    | 'labelIdentifierFieldMetadataId'
    | 'nameSingular'
    | 'imageIdentifierFieldMetadataId'
  >;
  record: ObjectRecord;
}): ObjectRecordIdentifier => {
  const labelIdentifierFieldMetadataItem
    = getLabelIdentifierFieldMetadataItem(objectMetadataItem);

  const labelIdentifierFieldValue = getLabelIdentifierFieldValue(
    record,
    labelIdentifierFieldMetadataItem,
    objectMetadataItem.nameSingular,
  );

  const imageIdentifierFieldMetadata = objectMetadataItem.fields.find(
    field => field.id === objectMetadataItem.imageIdentifierFieldMetadataId,
  );

  const avatarType = getAvatarType(objectMetadataItem.nameSingular);

  // TODO: This is a temporary solution before we seed imageIdentifierFieldMetadataId in the database
  const avatarUrl = getAvatarUrl(
    objectMetadataItem.nameSingular,
    record,
    imageIdentifierFieldMetadata,
  );

  const linkToShowPage = getLinkToShowPage(
    objectMetadataItem.nameSingular,
    record,
  );

  return {
    id: record.id,
    name: `${labelIdentifierFieldValue}`,
    avatarUrl,
    avatarType,
    linkToShowPage,
  };
};
