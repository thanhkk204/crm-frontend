'use client';
import type { MutationGetLoginTokenFromCredentialsArgs } from '@/generated/graphql';
import { routerPath } from '@/configs/router-path';
import {
  useGetAuthTokensFromLoginTokenMutation,
  useGetLoginTokenFromCredentialsMutation,
} from '@/generated/graphql';
import { setAuthToken } from '@/utils/cookie/auth';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export const useLogin = () => {
  const router = useRouter();
  const [getLoginTokenFromCredentials, { loading: loadingLoginToken }]
    = useGetLoginTokenFromCredentialsMutation();
  const [
    getAuthTokensFromLoginToken,
    { loading: loadingAuthTokensFromLoginToken },
  ] = useGetAuthTokensFromLoginTokenMutation();
  const loading = loadingLoginToken || loadingAuthTokensFromLoginToken;
  const login = useCallback(
    async (args: MutationGetLoginTokenFromCredentialsArgs) => {
      if (loading) {
        return;
      }
      const getLoginTokenResult = await getLoginTokenFromCredentials({
        variables: {
          ...args,
        },
      });
      const loginToken
        = getLoginTokenResult?.data?.getLoginTokenFromCredentials?.loginToken;
      const authTokensResult = await getAuthTokensFromLoginToken({
        variables: {
          loginToken: loginToken?.token ?? '',
          origin: args?.origin,
        },
      });
      setAuthToken(authTokensResult?.data);
      router.push(routerPath.home);
    },
    [
      getLoginTokenFromCredentials,
      getAuthTokensFromLoginToken,
      loading,
      router,
    ],
  );
  return {
    login,
    loading,
  };
};
