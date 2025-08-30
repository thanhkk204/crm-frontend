import type { IOptionSelect } from '@/types/fields';
import {
  AiProviderProviderTypeEnum,
  ChunkingStrategy,
  KnowledgeBaseAccessLevelEnum,
  KnowledgeBaseDepartmentEnum,
  KnowledgeBaseTagsEnum,
  KnowledgeBaseTypeEnum,
} from '@/generated/graphql';

export const optionsProviderType: IOptionSelect[] = Object.values(
  AiProviderProviderTypeEnum,
)?.map(
  (value): IOptionSelect => ({
    label: value,
    value,
  }),
);

export const chatbotProviderOptions: IOptionSelect[] = [
  {
    label: 'OpenAI',
    value: 'openai',
  },

  {
    label: 'Gemini',
    value: 'gemini',
  },
];

export const optionsTypeKnowledge = [
  {
    label: 'Faq',
    value: KnowledgeBaseTypeEnum.faq,
  },
  {
    label: 'General',
    value: KnowledgeBaseTypeEnum.general,
  },
  {
    label: 'Policy',
    value: KnowledgeBaseTypeEnum.policy,
  },
  {
    label: 'Product',
    value: KnowledgeBaseTypeEnum.product,
  },
  {
    label: 'Support',
    value: KnowledgeBaseTypeEnum.support,
  },
  {
    label: 'Training',
    value: KnowledgeBaseTypeEnum.training,
  },
];

export const optionsDepartmentKnowledge: IOptionSelect[] = [
  {
    label: 'Engineering',
    value: KnowledgeBaseDepartmentEnum.engineering,
  },

  {
    label: 'Finance',
    value: KnowledgeBaseDepartmentEnum.finance,
  },

  {
    label: 'HR',
    value: KnowledgeBaseDepartmentEnum.hr,
  },

  {
    label: 'Marketing',
    value: KnowledgeBaseDepartmentEnum.marketing,
  },

  {
    label: 'Sales',
    value: KnowledgeBaseDepartmentEnum.sales,
  },

  {
    label: 'Shared',
    value: KnowledgeBaseDepartmentEnum.shared,
  },

  {
    label: 'Support',
    value: KnowledgeBaseDepartmentEnum.support,
  },
];

export const optionsTagsKnowledge: IOptionSelect[] = [
  {
    label: 'Business',
    value: KnowledgeBaseTagsEnum.business,
  },

  {
    label: 'Customer Facing',
    value: KnowledgeBaseTagsEnum.customer_facing,
  },

  {
    label: 'Internal',
    value: KnowledgeBaseTagsEnum.internal,
  },

  {
    label: 'Legal',
    value: KnowledgeBaseTagsEnum.legal,
  },

  {
    label: 'Technical',
    value: KnowledgeBaseTagsEnum.technical,
  },
];

export const optionsAccessLevelKnowledge: IOptionSelect[] = [
  {
    label: 'Department',
    value: KnowledgeBaseAccessLevelEnum.department,
  },

  {
    label: 'Private',
    value: KnowledgeBaseAccessLevelEnum.private,
  },

  {
    label: 'Public',
    value: KnowledgeBaseAccessLevelEnum.public,
  },

  {
    label: 'Restricted',
    value: KnowledgeBaseAccessLevelEnum.restricted,
  },
];

export const optionsChunkingStrategy: IOptionSelect[] = [
  {
    label: 'DEFAULT',
    value: ChunkingStrategy.DEFAULT,
  },

  {
    label: 'FILE_LOADER',
    value: ChunkingStrategy.FILE_LOADER,
  },

  {
    label: 'LANGCHAIN',
    value: ChunkingStrategy.LANGCHAIN,
  },

  {
    label: 'UNSTRUCTURED',
    value: ChunkingStrategy.UNSTRUCTURED,
  },
];
