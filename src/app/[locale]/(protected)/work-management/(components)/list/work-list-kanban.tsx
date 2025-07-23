import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import KanbanBoard from '@/components/kanban/kanban-board';
import KanbanLeadCard from '@/components/kanban/kanban-lead-card';
import { KANBAN_DATA } from '@/configs/kanban-data';
import { useState } from 'react';

const WorkListKanban = () => {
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

export default WorkListKanban;
