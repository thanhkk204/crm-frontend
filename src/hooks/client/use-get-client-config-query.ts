import type { Telemetry } from 'next/dist/telemetry/storage';
import type {
  ApiConfig,
  AuthProviders,
  Billing,
  Captcha,
  Maybe,
  Scalars,
  Sentry,
  Support,
} from '@/generated/graphql';
import { use } from 'react';

export type ClientConfig = {
  api: ApiConfig;
  authProviders: AuthProviders;
  billing: Billing;
  captcha: Captcha;
  chromeExtensionId?: Maybe<Scalars['String']>;
  debugMode: Scalars['Boolean'];
  sentry: Sentry;
  signInPrefilled: Scalars['Boolean'];
  signUpDisabled: Scalars['Boolean'];
  support: Support;
  telemetry: Telemetry;
};

export const useGetClientConfigQuery = (): ClientConfig => {
  const response = use(
    fetch(`/client-config`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    }),
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch client config: ${response.status} ${response.statusText}`,
    );
  }

  return response.json() as unknown as ClientConfig;
};
