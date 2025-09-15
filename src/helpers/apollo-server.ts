/* eslint-disable unicorn/throw-new-error */
import type { PayloadApolloInit } from '@/types/apollo';
import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client';
import { GRAPHQL_ENDPOINT } from '@/constants/graphql';
import {
  ApolloHttpLinkInit,
  ApolloHttpSetContext,
  ApolloOnError,
} from './apollo-partial';

export const apolloInitServer = ({
  url = GRAPHQL_ENDPOINT,
  token,
  initHeaders,
}: PayloadApolloInit) => {
  // Bước 1: Tạo link HTTP tới server GraphQL
  const httpLink = ApolloHttpLinkInit(url);

  // // Bước 2: Tạo link để chèn token vào mỗi request
  const authLink = ApolloHttpSetContext(token, initHeaders);

  // Bước 3: Link xử lý lỗi
  const errorLink = ApolloOnError();

  return new ApolloClient({
    link: ApolloLink.from([authLink, errorLink, httpLink]),
    cache: new InMemoryCache(),
    ssrMode: true,
  });
};
