import { z } from 'zod';

export enum OrganizationUnitTypeEnum {
  CORPORATION = 'CORPORATION', // Tập đoàn
  COMPANY = 'COMPANY', // Công ty
  SUBSIDIARY = 'SUBSIDIARY', // Công ty con
  BRANCH = 'BRANCH', // Chi nhánh
  DEPARTMENT = 'DEPARTMENT', // Phòng ban
  TEAM = 'TEAM', // Đội nhóm
  PROJECT = 'PROJECT', // Dự án
  DIVISION = 'DIVISION', // Bộ phận
  UNIT = 'UNIT', // Đơn vị
  OFFICE = 'OFFICE', // Văn phòng
  REGION = 'REGION', // Khu vực
  CUSTOM = 'CUSTOM', // Tùy chỉnh
}

export const organizationUnitFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  code: z.string().optional(),
  type: z.nativeEnum(OrganizationUnitTypeEnum, {
    required_error: 'Type is required',
  }),
  description: z.string().optional(),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  additionalEmails: z.array(z.string().email()).optional(),
  phone: z.string().optional(),
  phoneCountryCode: z.string().optional(),
  phoneCallingCode: z.string().optional(),
  additionalPhones: z.array(z.string()).optional(),
  website: z.string().url('Invalid URL').optional().or(z.literal('')),
  establishedAt: z.date().optional().nullable(),
  headCount: z.preprocess(
    val => (String(val).trim() === '' ? undefined : Number(val)),
    z.number().int('Head count must be an integer').optional(),
  ),
  budget: z.preprocess(
    val => (String(val).trim() === '' ? undefined : Number(val)),
    z.number().optional(),
  ),
  isActive: z.boolean().default(true),
  position: z.preprocess(
    val => (String(val).trim() === '' ? undefined : Number(val)),
    z.number().int('Position must be an integer').optional(),
  ),
  parentId: z
    .string()
    .uuid('Parent ID must be a valid UUID')
    .optional()
    .nullable(),
});

export type OrganizationUnitFormValues = z.infer<
  typeof organizationUnitFormSchema
>;
