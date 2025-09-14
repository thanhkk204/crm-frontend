'use client';
import { useApolloClient } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { routerPath } from '@/configs/router-path';
import { removeAuthToken } from '@/utils/cookie/auth';

export const useLogout = () => {
  const client = useApolloClient();
  const router = useRouter();
  return useCallback(async () => {
    removeAuthToken();
    await client.clearStore();
    router.push(routerPath.signIn);
  }, [router, client]);
};
