'use client';
import type { View } from '@/generated/graphql';
import type { FC, PropsWithChildren } from 'react';
import { findAllViewsOperationSignatureFactory } from '@/helpers/operation-signatures/find-all-views-operation-signature-factory';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { createContext, use, useMemo } from 'react';
import { useAuth } from './auth-provider';
import { useObjectItemsProvider } from './object-items-provider';

export type ViewsValues = {
  views: View[];
};

const ViewsContext = createContext<ViewsValues>({
  views: [],
});

const ViewsProvider: FC<PropsWithChildren> = ({ children }) => {
  const { isWorkspaceActive } = useAuth();
  const { handleFindObjItems } = useObjectItemsProvider();
  const findAllViewsOperationSignature = findAllViewsOperationSignatureFactory({
    objectMetadataItem: handleFindObjItems(
      CoreObjectNameSingular.View,
    ),
  });

  const { data } = useFindManyRecords({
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

  const values = useMemo(() => {
    return { views: views ?? [] };
  }, [views]);

  return (
    <ViewsContext value={values}>
      {children}
    </ViewsContext>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useViews = () => {
  const context = use(ViewsContext);
  const { isWorkspaceActive } = useAuth();
  const { handleFindObjItems } = useObjectItemsProvider();
  const findAllViewsOperationSignature = findAllViewsOperationSignatureFactory({
    objectMetadataItem: handleFindObjItems(
      CoreObjectNameSingular.View,
    ),
  });
  const { refetch } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.View,
    filter: findAllViewsOperationSignature.variables.filter,
    recordGqlFields: findAllViewsOperationSignature.fields,
    skip: !isWorkspaceActive,
  });

  return { ...context, refetch };
};

export default ViewsProvider;
