import type { IApolloBaseMutate } from '@/types/apollo';
import type { FetchResult, MaybeMasked } from '@apollo/client';
import {
  GRAPHQL_ENDPOINT,
  GRAPHQL_METADATA_ENDPOINT,
} from '@/constants/graphql';
import { API_URL } from '@/constants/server';
import { apolloInitServer } from '@/helpers/apollo-server';
import { joinPathParent } from '@/utils/join-url';

export async function apolloServerMutate<T>({
  token,
  url,
  isMetadata,
  mutateOptions,
  initHeaders,
}: IApolloBaseMutate<T>): Promise<FetchResult<MaybeMasked<T>> | undefined> {
  try {
    const graphqlUrl = isMetadata
      ? GRAPHQL_METADATA_ENDPOINT
      : GRAPHQL_ENDPOINT;
    const server = apolloInitServer({
      url: joinPathParent(API_URL, url || graphqlUrl),
      token,
      initHeaders,
    });
    return await server.mutate(mutateOptions);
  } catch {
    return undefined;
  }
}
