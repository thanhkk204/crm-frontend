import type { OrderBy, RecordGqlOperationOrderBy } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { getOrderByFieldForObjectMetadataItem } from '@/utils/fields/get-object-order-by-field';

export const useGetObjectOrderByField = ({
  objectNameSingular,
}: {
  objectNameSingular: string;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();

  const objectMetadataItem = handleFindObjItems(objectNameSingular) as any;

  const getObjectOrderByField = (
    orderBy: OrderBy,
  ): RecordGqlOperationOrderBy => {
    return getOrderByFieldForObjectMetadataItem(objectMetadataItem, orderBy);
  };

  return { getObjectOrderByField };
};
