import type { IObjectTranslateStatusLead } from '@/types/graphql';
import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import { LeadStatusEnum } from '@/generated/graphql';

export const objectTranslateStatusLead: IObjectTranslateStatusLead = {
  [LeadStatusEnum.NEW]: 'Mới',
  [LeadStatusEnum.CONTACTED]: 'Đã liên hệ',
  [LeadStatusEnum.POTENTIAL]: 'Có tiềm năng',
  [LeadStatusEnum.QUALIFIED]: 'Đã xác thực',
  [LeadStatusEnum.NEGOTIATING]: 'Đàm phán',
  [LeadStatusEnum.CONVERTED]: 'Đã chuyển đổi',
  [LeadStatusEnum.NOT_INTERESTED]: 'Không quan tâm',
};

export const initObjectTranslateStatusLead = new Map<
  LeadStatusEnum,
  KanbanColumn<SalesActivityCardData>
>([
  [
    LeadStatusEnum.NEW,
    {
      id: LeadStatusEnum.NEW,
      title: objectTranslateStatusLead[LeadStatusEnum.NEW],
      cards: [],
    },
  ],

  [
    LeadStatusEnum.CONTACTED,
    {
      id: LeadStatusEnum.CONTACTED,
      title: objectTranslateStatusLead[LeadStatusEnum.CONTACTED],
      cards: [],
    },
  ],

  [
    LeadStatusEnum.POTENTIAL,
    {
      id: LeadStatusEnum.POTENTIAL,
      title: objectTranslateStatusLead[LeadStatusEnum.POTENTIAL],
      cards: [],
    },
  ],

  [
    LeadStatusEnum.QUALIFIED,
    {
      id: LeadStatusEnum.QUALIFIED,
      title: objectTranslateStatusLead[LeadStatusEnum.QUALIFIED],
      cards: [],
    },
  ],

  [
    LeadStatusEnum.NEGOTIATING,
    {
      id: LeadStatusEnum.NEGOTIATING,
      title: objectTranslateStatusLead[LeadStatusEnum.NEGOTIATING],
      cards: [],
    },
  ],

  [
    LeadStatusEnum.CONVERTED,
    {
      id: LeadStatusEnum.CONVERTED,
      title: objectTranslateStatusLead[LeadStatusEnum.CONVERTED],
      cards: [],
    },
  ],

  [
    LeadStatusEnum.NOT_INTERESTED,
    {
      id: LeadStatusEnum.NOT_INTERESTED,
      title: objectTranslateStatusLead[LeadStatusEnum.NOT_INTERESTED],
      cards: [],
    },
  ],
]);
