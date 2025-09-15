'use client';
import type { OperationVariables } from '@apollo/client';
import type { FC, PropsWithChildren } from 'react';
import type { View } from '@/generated/graphql';
import { createContext, use, useCallback, useMemo } from 'react';
import { findAllViewsOperationSignatureFactory } from '@/helpers/operation-signatures/find-all-views-operation-signature-factory';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { useAuth } from './auth-provider';
import { useObjectItemsProvider } from './object-items-provider';

export type ViewsValues = {
  views: View[];
  handleFindViewByObjectItem: (objectId?: string) => View | undefined;
  handleFilterViewByObjectItem: (objectId?: string) => View[] | undefined;
  refetch: (variables?: Partial<OperationVariables>) => void;
  handleFindViewById: (viewId?: string) => View | undefined;
};

const ViewsContext = createContext<ViewsValues>({
  views: [],
  handleFindViewByObjectItem: () => undefined,
  refetch: () => {},
  handleFilterViewByObjectItem: () => undefined,
  handleFindViewById: () => undefined,
});

const ViewsProvider: FC<PropsWithChildren> = ({ children }) => {
  const { isWorkspaceActive } = useAuth();
  const { handleFindObjItems } = useObjectItemsProvider();
  const findAllViewsOperationSignature = findAllViewsOperationSignatureFactory({
    objectMetadataItem: handleFindObjItems(CoreObjectNameSingular.View),
  });

  const { data, refetch } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.View,
    filter: findAllViewsOperationSignature.variables.filter,
    recordGqlFields: findAllViewsOperationSignature.fields,
    skip: !isWorkspaceActive,
  });

  const views = useMemo(() => {
    return data?.views?.edges?.map(({ node }) => {
      return { ...node } as View;
    });
  }, [data]);

  const handleFindViewByObjectItem = useCallback(
    (objectId?: string) => {
      return views?.find(view => view?.objectMetadataId === objectId);
    },
    [views],
  );

  const handleFindViewById = useCallback(
    (viewId?: string) => {
      return views?.find(view => view?.id === viewId);
    },
    [views],
  );

  const handleFilterViewByObjectItem = useCallback(
    (objectId?: string) => {
      return views
        ?.filter(view => view?.objectMetadataId === objectId)
        .sort((a, b) => a.position - b.position);
    },
    [views],
  );

  const values = useMemo(() => {
    return {
      views: views ?? [],
      handleFindViewByObjectItem,
      refetch,
      handleFilterViewByObjectItem,
      handleFindViewById,
    };
  }, [
    views,
    handleFindViewByObjectItem,
    refetch,
    handleFilterViewByObjectItem,
    handleFindViewById,
  ]);

  return <ViewsContext value={values}>{children}</ViewsContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useViews = () => {
  const context = use(ViewsContext);

  return { ...context };
};

export default ViewsProvider;
