/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
'use client';

import type { GetAuthTokensFromLoginTokenMutation, User } from '@/generated/graphql';
import type { PropsWithChildren } from 'react';
import { routerPath } from '@/configs/router-path';
import { useGetCurrentUserQuery } from '@/generated/graphql';
import { getAccessToken, removeAuthToken, setAuthToken } from '@/utils/cookie/auth';
import { useRouter } from 'next/navigation';
import { createContext, use, useCallback, useEffect, useMemo, useState } from 'react';

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (data?: GetAuthTokensFromLoginTokenMutation | null) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const { data: userData, loading: userLoading } = useGetCurrentUserQuery({
    skip: !getAccessToken(),
  });

  useEffect(() => {
    if (userData?.currentUser) {
      setUser(userData.currentUser as User);
    }
    setIsLoading(userLoading);
  }, [userData, userLoading]);

  const login = useCallback((data?: GetAuthTokensFromLoginTokenMutation | null) => {
    router.push(routerPath.home);
    setAuthToken(data);
  }, [router]);

  const logout = useCallback(() => {
    removeAuthToken();
    setUser(null);
    router.push(routerPath.signIn);
  }, [router]);

  const values = useMemo(() => {
    return {
      user,
      isLoading,
      login,
      logout,
    };
  }, [user, isLoading, logout, login]);

  return (
    <AuthContext
      value={values}
    >
      {children}
    </AuthContext>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = use(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
