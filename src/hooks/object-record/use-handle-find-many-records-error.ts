import type { ApolloError } from '@apollo/client';
import { useCallback } from 'react';

export const useHandleFindManyRecordsError = ({
  handleError,
}: {
  handleError?: (error?: Error) => void;
}) => {
  const handleFindManyRecordsError = useCallback(
    (error: ApolloError) => {
      handleError?.(error);
    },
    [handleError],
  );

  return {
    handleFindManyRecordsError,
  };
};
