'use client';

import client from '@/configs/apollo-client';
import { AuthProvider } from '@/providers/auth-provider';
import { ApolloProvider } from '@apollo/client';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={client}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ApolloProvider>
  );
}
