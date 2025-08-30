import type { HttpOptions } from '@apollo/client';
import { IGNORE_TOKEN } from '@/constants/auth';
import { getAccessToken } from '@/utils/cookie/auth';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import createUploadLink from 'apollo-upload-client/createUploadLink.mjs';
import { toast } from 'sonner';

export const ApolloHttpLinkInit = (
  uri: string,
  options?: Omit<HttpOptions, 'uri'>,
) =>
  createUploadLink({
    uri,
    ...(options ?? {}),
  });

export const ApolloHttpSetContext = (
  serverToken?: string,
  initHeaders?: HeadersInit,
) =>
  setContext((graphql, { headers }) => {
    // Kiểm tra xem có phải operation cần bỏ qua token không
    if (IGNORE_TOKEN?.includes(graphql?.operationName ?? '')) {
      return { headers };
    }

    // Lấy token dựa trên môi trường
    let token: string | undefined;
    if (typeof window === 'undefined') {
      // Server-side: sử dụng token được truyền vào
      token = serverToken;
    } else {
      // Client-side: lấy token từ cookie
      token = getAccessToken();
    }

    //
    // Trả về headers có chèn Authorization
    return {
      headers: {
        ...headers,
        ...(initHeaders ?? {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
  });

export const ApolloOnError = () =>
  onError(({ graphQLErrors, networkError }) => {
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
