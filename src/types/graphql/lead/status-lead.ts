import type { LeadStatusEnum } from '@/generated/graphql';
import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';

export type IObjectTranslateStatusLead = Record<LeadStatusEnum, string>;

export type IInitObjectTranslateStatusLead =
  KanbanColumn<SalesActivityCardData>;
