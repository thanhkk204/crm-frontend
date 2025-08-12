import type { FindManyLeadQuery } from '@/generated/graphql';
import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import { initObjectTranslateStatusLead } from '@/configs/status-lead';
import { unionBy } from 'lodash-es';
import { formatDate } from './date/date';
import { joinFullName } from './functions';

export const formatLeadKanban = (leads?: FindManyLeadQuery['leads']) => {
  return (leads?.edges ?? [])?.reduce((total, current) => {
    const currentLead = current?.node;
    const status = currentLead?.status as any;
    if (status && total.has(status)) {
      const arrStatus = total.get(status) as KanbanColumn<SalesActivityCardData>;
      const createdAt = (currentLead as any)?.createdAt;
      const assigneeName = (currentLead as any)?.assignee?.name;
      arrStatus?.cards.push({
        assignee: {
          avatar: currentLead?.avatarUrl ?? '',
          name: joinFullName({ name: assigneeName }),
        },
        company: currentLead?.jobTitle ?? '',
        id: currentLead?.id,
        title: joinFullName({
          name: {
            firstName: currentLead?.firstName ?? '',
            lastName: currentLead?.lastName ?? '',
          },
        }),
        product: '',
        value: currentLead?.expectedValue ?? 0,
        phone: currentLead?.phone ?? '',
        email: currentLead?.email ?? '',
        tags: [
          { name: 'cold', color: 'bg-blue-200 text-blue-800' },
          { name: 'enterprise', color: 'bg-purple-200 text-purple-800' },
        ],
        dueDate: createdAt ? formatDate(createdAt) : '',
      });
      arrStatus.cards = unionBy(arrStatus?.cards, 'id');
      total.set(status, arrStatus);
    }
    return total;
  }, initObjectTranslateStatusLead).values().toArray();
};
