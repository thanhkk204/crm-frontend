import { z } from 'zod';

export const chatbotProviderSchema = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên nhà cung cấp',
  }),
  credentials: z.object({
    apiKey: z.string({
      required_error: 'Vui lòng nhập api key',
    }),
    baseUrl: z.string({
      required_error: 'Vui lòng nhập đường dẫn',
    }),
  }),
});
