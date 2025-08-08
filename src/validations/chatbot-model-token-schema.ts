import { z } from 'zod';

export const chatbotModelSchema = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên mô hình',
  }),
  provider: z.string({
    required_error: 'Vui lòng chọn nhà cung cấp',
  }),
});
