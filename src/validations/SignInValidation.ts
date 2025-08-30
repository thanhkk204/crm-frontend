import { z } from 'zod';

export const signInValidationScheme = z.object({
  username: z.string({
    required_error: 'Tên đăng nhập không được để trống',
  }),
  password: z
    .string({
      required_error: 'Mật khẩu không được để trống',
    })
    .min(4, 'Mật khẩu tối thiểu 4 ký tự')
    .max(20, 'Mật khẩu tối đa 20 ký tự'),
});
