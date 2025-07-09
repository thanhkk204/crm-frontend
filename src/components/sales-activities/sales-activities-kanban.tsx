'use client';

import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import { KANBAN_DATA } from '@/configs/kanban-data';
import { useState } from 'react';
import KanbanBoard from '../kanban/kanban-board';
import KanbanLeadCard from '../kanban/kanban-lead-card';

const SalesActivitiesKanban = () => {
  const [columns, setColumns] = useState<KanbanColumn<SalesActivityCardData>[]>(KANBAN_DATA);

  const handleColumnsChange = (newColumns: KanbanColumn<SalesActivityCardData>[]) => {
    setColumns(newColumns);
  };

  const renderCard = (cardData: SalesActivityCardData) => {
    return <KanbanLeadCard key={cardData.id} card={cardData} />;
  };

  return (
    <KanbanBoard
      columns={columns}
      onColumnsChange={handleColumnsChange}
      renderCard={renderCard}
    />
  );
};

export default SalesActivitiesKanban;
