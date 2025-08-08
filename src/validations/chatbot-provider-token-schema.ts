import { z } from 'zod';

export const chatbotProviderSchema = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên nhà cung cấp',
  }),
});
