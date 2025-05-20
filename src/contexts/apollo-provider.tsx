'use client';
import type { FC, PropsWithChildren } from 'react';
import client from '@/configs/apollo-client';
import { ApolloProvider } from '@apollo/client';

const ApolloWrapperProvider: FC<PropsWithChildren> = ({ children }) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloWrapperProvider;
