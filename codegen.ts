import type { CodegenConfig } from '@graphql-codegen/cli';
import { GRAPHQL_ENDPOINT } from './src/constants/graphql';
import { joinPathParent } from './src/utils/join-url';
import 'dotenv/config';

const config: CodegenConfig = {
  schema: {
    [joinPathParent(process.env.API_URL ?? '', GRAPHQL_ENDPOINT)]: {
      headers: {
        Authorization: `Bearer ${process.env.TOKEN_GRAPHQL}`,
      },
    },
  },
  documents: ['src/**/graphql/**/**/*.ts', '!src/**/graphql/object-metadata/**/*.ts', '!src/**/graphql/databases/**/*.ts', '!src/**/graphql/organization-unit/**/*.ts', '!src/**/graphql/chatbot/**/*.ts', '!src/**/graphql/facebook/**/*.ts'],
  generates: {
    './src/generated/graphql.tsx': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        skipTypename: false,
        withHooks: true,
        withHOC: false,
        withComponent: false,
        scalars: {
          DateTime: 'string',
        },
        namingConvention: { enumValues: 'keep' },
      },
    },
  },
};

export default config;
