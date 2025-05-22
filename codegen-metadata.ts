import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema:
    `${process.env.REACT_APP_SERVER_BASE_URL ?? 'http://localhost:3000'
    }/metadata`,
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
