import { LeadPriorityEnum, LeadSource, LeadStatus } from '@/generated/graphql';
import { z } from 'zod';

export const validateLeadSchema = z.object({
  name: z.string({
    required_error: 'Tên không được để trống',
  }).min(1, 'Tên không được để trống'),
  email: z.string({
    required_error: 'Email không được để trống',
  }).email('Email không hợp lệ'),
  phone: z.string({
    required_error: 'Số điện thoại không được để trống',
  }),
  jobTitle: z.string().optional(),
  expectedValue: z.number().optional(),
  notes: z.string().optional(),
  provinceId: z.string().optional(),
  source: z.nativeEnum(LeadSource).optional(),
  status: z.nativeEnum(LeadStatus).optional(),
  priority: z.nativeEnum(LeadPriorityEnum).optional(),
  assigneeId: z.string().optional(),
  tags: z.array(z.string()).optional(), // Array of tag values
  // productIds: z.array(z.string()).optional(), // Tạm thời comment
  content: z.string().optional(),
  description: z.string().optional(),
  leadScore: z.number().optional(),
  avatarUrl: z.string().optional(),
  assignedAt: z.string().optional(),
});
