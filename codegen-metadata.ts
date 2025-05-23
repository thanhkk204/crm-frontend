import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: {
    [`${process.env.API_URL ?? 'http://localhost:3000'}/metadata`]: {
      headers: {
        Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyMDIwMjAyMC05ZTNiLTQ2ZDQtYTU1Ni04OGI5ZGRjMmIwMzQiLCJ3b3Jrc3BhY2VJZCI6IjIwMjAyMDIwLTFjMjUtNGQwMi1iZjI1LTZhZWNjZjdlYTQxOSIsIndvcmtzcGFjZU1lbWJlcklkIjoiMjAyMDIwMjAtMDY4Ny00YzQxLWI3MDctZWQxYmZjYTk3MmE3IiwidXNlcldvcmtzcGFjZUlkIjoiMjAyMDIwMjAtOWUzYi00NmQ0LWE1NTYtODhiOWRkYzJiMDM1IiwiaWF0IjoxNzQ3OTk2Mjk5LCJleHAiOjE3NDc5OTgwOTl9.xWWf6w0hU8u4XLdQhyuia8UXbI8kud3JFF0BLczIaYs`,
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
