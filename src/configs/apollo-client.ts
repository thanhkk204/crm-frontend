import { GRAPHQL_ENDPOINT } from '@/constants/graphql';
import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import Cookies from 'js-cookie';

// Create HTTP link to GraphQL server
const httpLink = new HttpLink({
  uri: GRAPHQL_ENDPOINT,
  credentials: 'include', // This ensures cookies are sent with requests
});

// Create auth link to add token to requests
const authLink = setContext((_, { headers }) => {
  // Get token from cookies
  const token = Cookies.get('accessToken');

  // Return headers with Authorization if token exists
  return {
    headers: {
      ...headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

// Create Apollo Client combining authLink and httpLink
const client = new ApolloClient({
  link: ApolloLink.from([authLink, httpLink]), // authLink runs first, then http
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
});

export default client;
