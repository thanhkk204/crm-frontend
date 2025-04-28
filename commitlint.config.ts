import type { UserConfig } from '@commitlint/types';

const Configuration: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'chore',
        'docs',
        'refactor',
        'test',
        'ci',
        'build',
        // 👇 Thêm các type bạn muốn vào đây
        'create',
        'update',
        'release',
      ],
    ],
  },
};

export default Configuration;
