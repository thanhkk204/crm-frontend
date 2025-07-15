import type { FindManyLeadQuery } from '@/generated/graphql';
import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import { initObjectTranslateStatusLead } from '@/configs/status-lead';
import { unionBy } from 'lodash-es';
import { joinFullName } from './functions';

export const formatLeadKanban = (leads?: FindManyLeadQuery['leads']) => {
  return leads?.edges?.reduce((total, current) => {
    const currentLead = current?.node;
    const status = currentLead?.status;
    if (status && total.has(status)) {
      const arrStatus = total.get(status) as KanbanColumn<SalesActivityCardData>;
      arrStatus?.cards.push({
        assignee: {
          avatar: currentLead?.avatarUrl ?? '',
          name: joinFullName({ name: currentLead?.assignee?.name }),
        },
        company: currentLead?.jobTitle ?? '',
        id: currentLead?.id,
        title: joinFullName({ name: {
          firstName: currentLead?.firstName ?? '',
          lastName: currentLead?.lastName ?? '',
        } }),
        product: '',
        value: 0,
        phone: currentLead?.phone ?? '',
        email: currentLead?.emails ?? '',
        tags: [],
        dueDate: currentLead?.assignedAt ?? '',
      });
      arrStatus.cards = unionBy(arrStatus?.cards, 'id');
      total.set(status, arrStatus);
    }
    return total;
  }, initObjectTranslateStatusLead).values().toArray();
};
