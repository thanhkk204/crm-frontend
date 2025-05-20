import { GRAPHQL_ENDPOINT } from '@/constants/graphql';
import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

// Bước 1: Tạo link HTTP tới server GraphQL
const httpLink = new HttpLink({
  uri: GRAPHQL_ENDPOINT, // URL GraphQL của bạn
});

// // Bước 2: Tạo link để chèn token vào mỗi request
const authLink = setContext((_, { headers }) => {
  // Lấy token từ localStorage (chỉ chạy ở client)
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  // Trả về headers có chèn Authorization
  return {
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : '',
    },
  };
});

// Bước 3: Tạo Apollo Client kết hợp cả authLink và httpLink
const client = new ApolloClient({
  link: ApolloLink.from([authLink, httpLink]), // authLink chạy trước, rồi mới gửi http
  cache: new InMemoryCache(),
});

export default client;
