import { z } from 'zod';

export const chatbotAgentSchema = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên agent',
  }),
  aiModelId: z.string({
    required_error: 'Vui lòng chọn mô hình',
  }),
  creativity: z.number({
    required_error: 'Vui lòng nhập độ sáng tạo',
  }),
  maxTokens: z.number({
    required_error: 'Vui nhập số lượng token',
  }),
  systemPrompt: z.string({
    required_error: 'Vui lòng nhập prompt',
  }),
});
