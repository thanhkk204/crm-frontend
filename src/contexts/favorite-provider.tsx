'use client';
import type { Favorite } from '@/generated/graphql';
import type { FC, PropsWithChildren } from 'react';
import { findAllFavoritesOperationSignatureFactory } from '@/helpers/operation-signatures/find-all-favorites-operation-signature-factory';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { createContext, use, useMemo } from 'react';
import { useAuth } from './auth-provider';
import { useObjectItemsProvider } from './object-items-provider';

export type FavoriteValues = {
  prefetchFavorites: Favorite[];
};

const FavoriteContext = createContext<FavoriteValues>({
  prefetchFavorites: [],
});

const FavoriteProvider: FC<PropsWithChildren> = ({ children }) => {
  const { isWorkspaceActive } = useAuth();
  const { handleFindObjItems } = useObjectItemsProvider();
  const findAllFavoritesOperationSignature = useMemo(() => {
    return findAllFavoritesOperationSignatureFactory({
      objectMetadataItem: handleFindObjItems(
        CoreObjectNameSingular.Favorite,
      ),
    });
  }, [handleFindObjItems]);

  const { data } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.Favorite,
    filter: findAllFavoritesOperationSignature.variables.filter,
    recordGqlFields: findAllFavoritesOperationSignature.fields,
    skip: !isWorkspaceActive,
  });

  const favorites = useMemo(() => {
    return data?.favorites?.edges?.map(({ node }) => {
      return { ...node } as Favorite;
    });
  }, [data]);

  const values = useMemo(() => {
    return { prefetchFavorites: favorites ?? [] };
  }, [favorites]);

  return (
    <FavoriteContext value={values}>
      {children}
    </FavoriteContext>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFavorite = () => use(FavoriteContext);

export default FavoriteProvider;
