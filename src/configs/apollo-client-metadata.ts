import { GRAPHQL_METADATA_ENDPOINT } from '@/constants/graphql';
import { apolloInit } from '@/helpers/apollo';

export default apolloInit(GRAPHQL_METADATA_ENDPOINT);
