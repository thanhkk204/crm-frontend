import { z } from 'zod';

export const chatbotKnowledgeSchema = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên kho kiến thức',
  }),
  type: z.string({
    required_error: 'Vui lòng chọn loại chi thức',
  }),

  department: z.string({
    required_error: 'Vui lòng chọn phòng ban',
  }),

  accessLevel: z.string({
    required_error: 'Vui lòng chọn mức độ',
  }),
});
