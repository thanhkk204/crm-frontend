import type { View } from '@/generated/graphql';
import type { Favorite } from '@/types/favorites';
import type { FieldMetadataItem, ObjectMetadataItem, ObjectRecord, ObjectRecordIdentifier } from '@/types/graphql';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { getObjectMetadataNamePluralFromViewId } from '@/helpers/object-metadata/get-object-metadata-name-plural-from-view-id';
import { isDefined } from './isDefined';
import { formatReplaceKey } from './join-url';

export type ProcessedFavorite = Favorite & {
  Icon?: string;
  objectNameSingular?: string;
};

export const sortFavorites = (
  favorites: Favorite[],
  favoriteRelationFieldMetadataItems: FieldMetadataItem[],
  getObjectRecordIdentifierByNameSingular: (
    record: ObjectRecord,
    objectNameSingular: string,
  ) => ObjectRecordIdentifier,
  hasLinkToShowPage: boolean,
  views: Pick<View, 'id' | 'name' | 'objectMetadataId' | 'icon'>[],
  objectMetadataItems: ObjectMetadataItem[],
) => {
  return favorites
    .map((favorite) => {
      if (
        isDefined(favorite.viewId)
        && isDefined(favorite.forWorkspaceMemberId)
      ) {
        const view = views.find(view => view.id === favorite.viewId);

        if (!isDefined(view)) {
          return {
            ...favorite,
          } as ProcessedFavorite;
        }

        const { namePlural } = getObjectMetadataNamePluralFromViewId(
          view,
          objectMetadataItems,
        );

        return {
          __typename: 'Favorite',
          id: favorite.id,
          recordId: view?.id,
          position: favorite.position,
          avatarType: 'icon',
          avatarUrl: '',
          labelIdentifier: view?.name,
          link: formatReplaceKey(dynamicPaths.objects, namePlural),
          forWorkspaceMemberId: favorite.forWorkspaceMemberId,
          favoriteFolderId: favorite.favoriteFolderId,
          objectNameSingular: 'view',
          Icon: view?.icon,
        } as ProcessedFavorite;
      }

      for (const relationField of favoriteRelationFieldMetadataItems) {
        if (isDefined((favorite as any)?.[relationField.name])) {
          const relationObject = (favorite as any)[relationField.name];

          const objectNameSingular
            = relationField.relation?.targetObjectMetadata
              .nameSingular ?? '';

          const objectRecordIdentifier
            = getObjectRecordIdentifierByNameSingular(
              relationObject,
              objectNameSingular,
            );

          return {
            __typename: 'Favorite',
            id: favorite.id,
            recordId: objectRecordIdentifier.id,
            position: favorite.position,
            avatarType: objectRecordIdentifier.avatarType,
            avatarUrl: objectRecordIdentifier.avatarUrl,
            labelIdentifier: objectRecordIdentifier.name,
            link: hasLinkToShowPage
              ? objectRecordIdentifier.linkToShowPage
              : '',
            forWorkspaceMemberId: favorite.forWorkspaceMemberId,
            favoriteFolderId: favorite.favoriteFolderId,
            objectNameSingular,
          } as ProcessedFavorite;
        }
      }
      return {
        ...favorite,
      } as ProcessedFavorite;
    })
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
};
