import { IGNORE_TOKEN } from '@/constants/auth';
import { GRAPHQL_ENDPOINT } from '@/constants/graphql';
import { getAccessToken } from '@/utils/cookie/auth';
import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { toast } from 'sonner';

export const apolloInit = (url: string = GRAPHQL_ENDPOINT) => {
// Bước 1: Tạo link HTTP tới server GraphQL
  const httpLink = new HttpLink({
    uri: url, // URL GraphQL của bạn
    credentials: 'include', // This ensures cookies are sent with requests
  });

  // // Bước 2: Tạo link để chèn token vào mỗi request
  const authLink = setContext((graphql, { headers }) => {
  // Lấy token từ localStorage (chỉ chạy ở client)
    const token = IGNORE_TOKEN?.includes(graphql?.operationName ?? '') ? '' : getAccessToken();

    // Trả về headers có chèn Authorization
    return {
      headers: {
        ...headers,
        'x-schema-version': 8,
        'x-locale': 'en',
        ...(token ? { Authorization: token ? `Bearer ${token}` : '' } : {}),
      },
    };
  });

  // Bước 3: Link xử lý lỗi
  const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors) {
      for (const err of graphQLErrors) {
        // Ví dụ: handle lỗi xác thực
        if (err.extensions?.code === 'UNAUTHENTICATED') {
          // Có thể redirect hoặc xoá token
          console.warn('User is unauthenticated');
          toast.error('Đăng nhập thất bại');
          // localStorage.removeItem('token');
          // window.location.href = '/login';
        }
      }
    }

    if (networkError) {
      console.error(`[Network error]: ${networkError}`);
      // Có thể hiện toast hoặc log ra monitoring system
    }
  });

  // Bước 3: Tạo Apollo Client kết hợp cả authLink và httpLink
  const client = new ApolloClient({
    link: ApolloLink.from([authLink, errorLink, httpLink]), // authLink chạy trước, rồi mới gửi http
    cache: new InMemoryCache(),
    defaultOptions: {
      watchQuery: {
        fetchPolicy: 'cache-and-network',
      },
    },
  });

  return client;
};
