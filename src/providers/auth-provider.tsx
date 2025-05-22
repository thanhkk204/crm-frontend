'use client';

import type { User } from '@/generated/graphql';
import { routerPath } from '@/configs/router-path';
import { useGetCurrentUserQuery } from '@/generated/graphql';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { createContext, use, useEffect, useState } from 'react';

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const { data: userData, loading: userLoading } = useGetCurrentUserQuery({
    skip: !Cookies.get('accessToken'),
  });

  useEffect(() => {
    if (userData?.currentUser) {
      setUser(userData.currentUser as User);
    }
    setIsLoading(userLoading);
  }, [userData, userLoading]);

  const login = (accessToken: string, refreshToken: string) => {
    // Store tokens in cookies
    Cookies.set('accessToken', accessToken, {
      expires: 7, // 7 days
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });
    Cookies.set('refreshToken', refreshToken, {
      expires: 30, // 30 days
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });
  };

  const logout = () => {
    Cookies.remove('accessToken');
    Cookies.remove('refreshToken');
    setUser(null);
    router.push(routerPath.signIn);
  };

  return (
    <AuthContext
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = use(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
