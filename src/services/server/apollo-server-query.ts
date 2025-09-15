import type { IApolloBase } from '@/types/apollo';
import type { ApolloQueryResult } from '@apollo/client';
import {
  GRAPHQL_ENDPOINT,
  GRAPHQL_METADATA_ENDPOINT,
} from '@/constants/graphql';
import { API_URL } from '@/constants/server';
import { apolloInitServer } from '@/helpers/apollo-server';
import { joinPathParent } from '@/utils/join-url';

export async function apolloServerQuery<T>({
  token,
  url,
  isMetadata,
  queryOptions,
  initHeaders,
}: IApolloBase<T>): Promise<ApolloQueryResult<T> | undefined> {
  try {
    const graphqlUrl = isMetadata
      ? GRAPHQL_METADATA_ENDPOINT
      : GRAPHQL_ENDPOINT;
    const server = apolloInitServer({
      url: joinPathParent(API_URL, url || graphqlUrl),
      token,
      initHeaders,
    });
    return await server.query(queryOptions);
  } catch {
    return undefined;
  }
}
