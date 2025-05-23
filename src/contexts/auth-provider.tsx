'use client';

import type { ICurrentUser } from '@/types/graphql/users/current-user';
import type { PropsWithChildren } from 'react';
import { createContext, use, useMemo } from 'react';

type AuthContextType = {
  user?: ICurrentUser | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  user?: ICurrentUser;
} & PropsWithChildren;

export function AuthProvider({ children, user }: AuthProviderProps) {
  // const login = useCallback((data?: GetAuthTokensFromLoginTokenMutation | null) => {
  //   router.push(routerPath.home);
  //   setAuthToken(data);
  // }, [router]);

  // const logout = useCallback(() => {
  //   removeAuthToken();
  //   router.push(routerPath.signIn);
  // }, [router]);

  const values = useMemo(() => {
    return {
      user,
    };
  }, [user]);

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
