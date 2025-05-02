export type IUseCookieServer<T> = {
  key: string;
  type?: 'boolean' | 'number' | 'string';
  convertValue?: (value?: string) => T;
};
