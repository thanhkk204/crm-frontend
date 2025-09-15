'use client';
import type { FC, PropsWithChildren } from 'react';
import { ApolloProvider } from '@apollo/client';
import client from '@/configs/apollo-client';

const ApolloWrapperProvider: FC<PropsWithChildren> = ({ children }) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloWrapperProvider;
