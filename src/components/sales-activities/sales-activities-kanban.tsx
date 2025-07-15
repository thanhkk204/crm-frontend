'use client';

import type { FindManyLeadQuery } from '@/generated/graphql';
import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import type { FC } from 'react';
import { KANBAN_DATA } from '@/configs/kanban-data';
import { formatLeadKanban } from '@/utils/kanban';
import { useMemo, useState } from 'react';
import KanbanBoard from '../kanban/kanban-board';
import KanbanLeadCard from '../kanban/kanban-lead-card';

type SalesActivitiesKanbanProps = {
  leads?: FindManyLeadQuery['leads'];
};

const SalesActivitiesKanban: FC<SalesActivitiesKanbanProps> = ({ leads }) => {
  const data = useMemo(() => formatLeadKanban(leads), [leads]);
  const [,setColumns] = useState<KanbanColumn<SalesActivityCardData>[]>(KANBAN_DATA);

  const handleColumnsChange = (newColumns: KanbanColumn<SalesActivityCardData>[]) => {
    setColumns(newColumns);
  };

  const renderCard = (cardData: SalesActivityCardData) => {
    return <KanbanLeadCard key={cardData.id} card={cardData} />;
  };

  return (
    <KanbanBoard
      columns={data ?? []}
      onColumnsChange={handleColumnsChange}
      renderCard={renderCard}
    />
  );
};

export default SalesActivitiesKanban;
