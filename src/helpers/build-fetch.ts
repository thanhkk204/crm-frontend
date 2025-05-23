import { GRAPHQL_ENDPOINT } from '@/constants/graphql';
import { API_URL } from '@/constants/server';
import { joinPathParent } from '@/utils/join-url';

// Helper function to build the API URL
export const buildApiUrl = <T>(url: string = GRAPHQL_ENDPOINT, search?: T): string => {
  const urlObject = new URL(joinPathParent(API_URL ?? '', url));
  if (search) {
    urlObject.search = new URLSearchParams(search).toString();
  }
  return urlObject.toString();
};

// Helper function to build the RequestInit object
export const buildRequestInit = (
  initRequest?: RequestInit,
  token?: string,
): RequestInit => {
  return {
    ...initRequest,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(initRequest?.headers ?? {}),
    },
  };
};
