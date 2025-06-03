import type { HttpOptions } from '@apollo/client';
import { IGNORE_TOKEN } from '@/constants/auth';
import { HttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { toast } from 'sonner';

export const ApolloHttpLinkInit = (uri: string, options?: Omit<HttpOptions, 'uri'>) => new HttpLink({
  uri, // URL GraphQL của bạn
  credentials: 'include', // This ensures cookies are sent with requests
  ...options,
});

export const ApolloHttpSetContext = (tokenAuth?: string, initHeaders?: HeadersInit) => setContext((graphql, { headers }) => {
  // Lấy token từ localStorage (chỉ chạy ở client)
  const token = IGNORE_TOKEN?.includes(graphql?.operationName ?? '') ? '' : tokenAuth;
  const isFormData = graphql?.variables && Object.hasOwn(graphql?.variables, 'file');

  // Trả về headers có chèn Authorization
  return {
    headers: {
      ...(isFormData && { 'Content-Type': 'multipart/form-data' }),
      ...headers,
      ...(initHeaders ?? {}),
      ...(token ? { Authorization: token ? `Bearer ${token}` : '' } : {}),
    },
  };
});

export const ApolloOnError = () => onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    for (const err of graphQLErrors) {
      // Ví dụ: handle lỗi xác thực
      if (err.extensions?.code === 'UNAUTHENTICATED') {
        // Có thể redirect hoặc xoá token
        console.warn('User is unauthenticated');
        // localStorage.removeItem('token');
        // window.location.href = '/login';
      }
      if (typeof window !== 'undefined') {
        toast.error(err.message);
      }
    }
  }

  if (networkError) {
    console.error(`[Network error]: ${networkError}`);
    // Có thể hiện toast hoặc log ra monitoring system
  }
});
