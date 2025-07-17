'use client';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import type { ObjectMetadataItem, RecordGqlEdge } from '@/types/graphql';
import type { DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/core';
import type { FC } from 'react';
import { useViews } from '@/contexts/views-provider';
import { isDefined } from '@/utils/isDefined';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useMemo } from 'react';
import TitleWithDescription from '../design/title-with-description';
import { SelectDisplay } from '../settings/fields/display/select-display';
import { Card, CardContent, CardTitle } from '../shadcn-ui/card';

type SalesActivitiesKanbanProps = {
  leads?: RecordGqlEdge[];
  objectMetadataItem?: ObjectMetadataItem;
} & Pick<IColumnTableLeads, 'handleDelete' | 'handleForm'>;

const SalesActivitiesKanban: FC<SalesActivitiesKanbanProps> = ({ objectMetadataItem }) => {
  const { handleFindViewByObjectItem } = useViews();
  const view = useMemo(() => handleFindViewByObjectItem(objectMetadataItem?.id), [handleFindViewByObjectItem, objectMetadataItem]);
  const recordIndexKanbanFieldMetadataId = view?.kanbanFieldMetadataId;
  const recordIndexKanbanFieldMetadataItem = objectMetadataItem?.fields?.find(
    field => field.id === recordIndexKanbanFieldMetadataId,
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    console.warn('🚀 ~ handleDragStart ~ event:', event);
  };

  const handleDragOver = (event: DragOverEvent) => {
    console.warn('🚀 ~ event:', event);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    console.warn('🚀 ~ handleDragEnd ~ event:', event);
  };

  if (!isDefined(recordIndexKanbanFieldMetadataItem)) {
    return null;
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const newItems = useMemo(() => {
    return (recordIndexKanbanFieldMetadataItem?.options ?? [])?.map(opt => opt?.id);
  }, [recordIndexKanbanFieldMetadataItem]);

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <SortableContext strategy={verticalListSortingStrategy} items={newItems}>
        <div className="flex gap-4">
          {recordIndexKanbanFieldMetadataItem?.options?.map((opt) => {
            return (
              <Card key={opt?.id} className="min-w-[200px] max-w-[200px] p-2">
                <CardTitle className="pb-2 border-b flex items-center gap-2">
                  <SelectDisplay color={opt?.color} label={opt?.label} />
                  <TitleWithDescription className="text-xs">10</TitleWithDescription>
                </CardTitle>

                <CardContent>
                  {/* <SortableContext items={items[containerId]} strategy={verticalListSortingStrategy}>
                    <div></div>
                  </SortableContext> */}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default SalesActivitiesKanban;
