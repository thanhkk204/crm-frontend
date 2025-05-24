import type { CodegenConfig } from '@graphql-codegen/cli';
import { GRAPHQL_METADATA_ENDPOINT } from './src/constants/graphql';
import { joinPathParent } from './src/utils/join-url';
import 'dotenv/config';

const config: CodegenConfig = {
  schema: {

    [joinPathParent(process.env.API_URL ?? '', GRAPHQL_METADATA_ENDPOINT)]: {
      headers: {
        Authorization: `Bearer ${process.env.TOKEN_GRAPHPL}`,
      },
    },
  },
  documents: ['src/**/graphql/object-metadata/**/*.ts'],
  overwrite: true,
  generates: {
    './src/generated-metadata/': {
      preset: 'client',
      presetConfig: {
        fragmentMasking: false,
      },
      config: {
        namingConvention: { enumValues: 'keep' },
      },
    },
  },
};

export default config;
