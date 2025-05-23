export type IFetchBase<T> = {
  search?: T;
  initResquest?: RequestInit;
  token?: string;
  url?: string;
  isPrimitive?: boolean;
  method?: 'POST' | 'GET' | 'PATCH' | 'PUT' | 'DELETE';
  language?: string;
  isMetadata?: boolean;
};
