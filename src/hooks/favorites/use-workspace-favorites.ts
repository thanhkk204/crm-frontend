import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useViews } from '@/contexts/views-provider';
import { FieldMetadataType } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { sortFavorites } from '@/utils/sortFavorites';
import { useMemo } from 'react';
import { useFilteredObjectMetadataItems } from '../object-metadata/use-filtered-object-metadata-items';
import { useGetObjectRecordIdentifierByNameSingular } from '../object-metadata/use-get-object-record-identifier-by-name-singular';
import { usePrefetchedFavoritesData } from './use-prefetched-favorites-data';

export const useWorkspaceFavorites = () => {
  const { handleFindObjItems, objectItems } = useObjectItemsProvider();
  const { workspaceFavorites } = usePrefetchedFavoritesData();
  const { views: prefetchViews } = useViews();
  const favoriteObjectMetadataItem = handleFindObjItems(CoreObjectNameSingular.Favorite);

  const getObjectRecordIdentifierByNameSingular
    = useGetObjectRecordIdentifierByNameSingular();

  const favoriteRelationFieldMetadataItems = useMemo(
    () =>
      (favoriteObjectMetadataItem?.fields ?? []).filter(
        fieldMetadataItem =>
          fieldMetadataItem.type === FieldMetadataType.RELATION
          && fieldMetadataItem.name !== 'forWorkspaceMember'
          && fieldMetadataItem.name !== 'favoriteFolder',
      ),
    [favoriteObjectMetadataItem?.fields],
  );

  const sortedWorkspaceFavorites = useMemo(
    () =>
      sortFavorites(
        workspaceFavorites.filter(favorite => favorite.viewId),
        favoriteRelationFieldMetadataItems,
        getObjectRecordIdentifierByNameSingular,
        false,
        prefetchViews,
        objectItems,
      ),
    [
      workspaceFavorites,
      favoriteRelationFieldMetadataItems,
      prefetchViews,
      objectItems,
      getObjectRecordIdentifierByNameSingular,
    ],
  );

  const workspaceFavoriteIds = new Set(
    sortedWorkspaceFavorites.map(favorite => (favorite as any)?.recordId),
  );

  const favoriteViewObjectMetadataIds = new Set(
    prefetchViews.reduce<string[]>((acc, view) => {
      if (workspaceFavoriteIds.has(view.id)) {
        acc.push(view.objectMetadataId);
      }
      return acc;
    }, []),
  );

  const { activeObjectMetadataItems } = useFilteredObjectMetadataItems();

  const activeObjectMetadataItemsInWorkspaceFavorites
    = activeObjectMetadataItems.filter(item =>
      favoriteViewObjectMetadataIds.has(item.id),
    );

  return {
    workspaceFavorites: sortedWorkspaceFavorites,
    workspaceFavoritesObjectMetadataItems:
      activeObjectMetadataItemsInWorkspaceFavorites,
  };
};
