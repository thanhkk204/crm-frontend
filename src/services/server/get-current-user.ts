import type { GetCurrentUserQuery } from '@/generated/graphql';
import type { ICurrentUser } from '@/types/graphql/users/current-user';
import { getAccessTokenServer } from '@/utils/server/cookie-server';
import { GET_CURRENT_USER } from '../graphql/users/queries/get-current-user';
import { apolloServerQuery } from './apollo-server-query';

export const getCurrentUser = async (): Promise<ICurrentUser | undefined> => {
  const token = await getAccessTokenServer();
  const data = await apolloServerQuery<GetCurrentUserQuery | undefined>({
    queryOptions: {
      query: GET_CURRENT_USER,
      fetchPolicy: 'no-cache',
    },
    token,
  });
  return data?.data?.currentUser;
};
