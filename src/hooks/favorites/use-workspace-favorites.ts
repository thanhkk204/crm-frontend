import type { ObjectMetadataItem } from '@/types/graphql';
import { useMemo } from 'react';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useViews } from '@/contexts/views-provider';
import { FieldMetadataType } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { sortFavorites } from '@/utils/sortFavorites';
import { useFilteredObjectMetadataItems } from '../object-metadata/use-filtered-object-metadata-items';
import { useGetObjectRecordIdentifierByNameSingular } from '../object-metadata/use-get-object-record-identifier-by-name-singular';
import { usePrefetchedFavoritesData } from './use-prefetched-favorites-data';

export const useWorkspaceFavorites = () => {
  const { handleFindObjItems, objectItems: objectMetadataItems }
    = useObjectItemsProvider();
  const { workspaceFavorites } = usePrefetchedFavoritesData();
  const { views: prefetchViews } = useViews();
  const favoriteObjectMetadataItem = handleFindObjItems(
    CoreObjectNameSingular.Favorite,
  ) as ObjectMetadataItem;

  const getObjectRecordIdentifierByNameSingular
    = useGetObjectRecordIdentifierByNameSingular();

  const favoriteRelationFieldMetadataItems = useMemo(
    () =>
      favoriteObjectMetadataItem.fields.filter(
        fieldMetadataItem =>
          fieldMetadataItem.type === FieldMetadataType.RELATION
          && fieldMetadataItem.name !== 'forWorkspaceMember'
          && fieldMetadataItem.name !== 'favoriteFolder',
      ),
    [favoriteObjectMetadataItem.fields],
  );

  const sortedWorkspaceFavorites = useMemo(
    () =>
      sortFavorites(
        workspaceFavorites.filter(favorite => favorite.viewId),
        favoriteRelationFieldMetadataItems,
        getObjectRecordIdentifierByNameSingular,
        false,
        prefetchViews,
        objectMetadataItems,
      ),
    [
      workspaceFavorites,
      favoriteRelationFieldMetadataItems,
      getObjectRecordIdentifierByNameSingular,
      prefetchViews,
      objectMetadataItems,
    ],
  );

  const workspaceFavoriteIds = useMemo(() => {
    return new Set(
      sortedWorkspaceFavorites.map((favorite) => {
        return favorite?.recordId;
      }),
    );
  }, [sortedWorkspaceFavorites]);

  const favoriteViewObjectMetadataIds = useMemo(() => {
    return new Set(
      prefetchViews.reduce<string[]>((acc, view) => {
        if (workspaceFavoriteIds.has(view.id)) {
          acc.push(view.objectMetadataId);
        }
        return acc;
      }, []),
    );
  }, [prefetchViews, workspaceFavoriteIds]);

  const { activeNonSystemObjectMetadataItems }
    = useFilteredObjectMetadataItems();

  const activeNonSystemObjectMetadataItemsInWorkspaceFavorites
    = activeNonSystemObjectMetadataItems.filter(item =>
      favoriteViewObjectMetadataIds.has(item.id),
    );

  return {
    workspaceFavorites: sortedWorkspaceFavorites,
    workspaceFavoritesObjectMetadataItems:
      activeNonSystemObjectMetadataItemsInWorkspaceFavorites,
  };
};
