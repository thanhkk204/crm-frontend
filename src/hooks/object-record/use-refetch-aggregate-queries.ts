import { useApolloClient } from '@apollo/client';
import { getAggregateQueryName } from '@/hooks/object-record/get-aggregate-query-name';

export const useRefetchAggregateQueries = ({
  objectMetadataNamePlural,
}: {
  objectMetadataNamePlural: string;
}) => {
  const apolloClient = useApolloClient();

  const refetchAggregateQueries = async () => {
    const queryName = getAggregateQueryName(objectMetadataNamePlural);

    await apolloClient.refetchQueries({
      include: [queryName],
    });
  };

  return {
    refetchAggregateQueries,
  };
};
