/* eslint-disable unicorn/throw-new-error */
import { GRAPHQL_ENDPOINT } from '@/constants/graphql';
import { getAccessToken } from '@/utils/cookie/auth';
import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client';
import { ApolloHttpLinkInit, ApolloHttpSetContext, ApolloOnError } from './apollo-partial';

export const apolloInit = (url: string = GRAPHQL_ENDPOINT) => {
  // Bước 1: Tạo link HTTP tới server GraphQL
  const httpLink = ApolloHttpLinkInit(url);

  // // Bước 2: Tạo link để chèn token vào mỗi request
  const authLink = ApolloHttpSetContext(getAccessToken());

  // Bước 3: Link xử lý lỗi
  const errorLink = ApolloOnError();

  // Bước 3: Tạo Apollo Client kết hợp cả authLink và httpLink
  const client = new ApolloClient({
    link: ApolloLink.from([authLink, errorLink, httpLink]), // authLink chạy trước, rồi mới gửi http
    cache: new InMemoryCache(),
  });
  return client;
};
