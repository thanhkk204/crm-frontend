import type { AuthTokenPair, Mutation } from '@/generated/graphql';
import { RenewTokenDocument } from '@/generated/graphql';
import { apolloServerMutate } from './apollo-server-mutate';

export const getRenewToken = async (
  token?: string,
): Promise<AuthTokenPair | undefined> => {
  const data = await apolloServerMutate<Mutation>({
    mutateOptions: {
      mutation: RenewTokenDocument,
      variables: {
        appToken: token,
      },
      fetchPolicy: 'network-only',
    },
  });
  return data?.data?.renewToken?.tokens;
};
