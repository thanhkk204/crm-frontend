import { z } from 'zod';

export const validateLeadSchema = z.object({
  name: z
    .string({
      required_error: 'Tên không được để trống',
    })
    .min(1, 'Tên không được để trống'),
  email: z
    .string({
      required_error: 'Email không được để trống',
    })
    .email('Email không hợp lệ'),
  phone: z.string({
    required_error: 'Số điện thoại không được để trống',
  }),
});
