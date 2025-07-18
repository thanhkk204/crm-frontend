'use client';
import type { View } from '@/generated/graphql';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { Active, DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/core';
import type { FC } from 'react';
import { DndContext, DragOverlay, MeasuringStrategy, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import { get } from 'lodash-es';
import { useMemo, useState } from 'react';
import { ScrollArea, ScrollBar } from '../shadcn-ui/scroll-area';
import KanbanSalesActivities from './kanban-sales-activities';
import KanbanSalesActivitiesWrapper from './kanban-sales-activities-wrapper';

type SalesActivitiesKanbanProps = {
  leads?: any[];
  objectMetadataItem?: ObjectMetadataItem;
  visibleFields?: FieldMetadataItem[];
  view?: View;
} & Pick<IColumnTableLeads, 'handleDelete' | 'handleForm'>;

const SalesActivitiesKanban: FC<SalesActivitiesKanbanProps> = ({ objectMetadataItem, leads, view, visibleFields }) => {
  const [currentActiveLead, setCurrentActiveLead] = useState<any | null>(null);
  const recordIndexKanbanFieldMetadataId = view?.kanbanFieldMetadataId;
  const recordIndexKanbanFieldMetadataItem = useMemo(() => {
    return (objectMetadataItem?.fields ?? [])?.find(
      field => field.id === recordIndexKanbanFieldMetadataId,
    );
  }, [recordIndexKanbanFieldMetadataId, objectMetadataItem?.fields]);

  const newLeads = useMemo(() => {
    return (leads ?? [])?.reduce((total: Map<string, { items: Map<string, any>; itemIds: string[] }>, current) => {
      const currentLead = current?.node;
      const status = get(currentLead, recordIndexKanbanFieldMetadataItem?.name ?? '');
      if (total.has(status)) {
        const newLeads = total.get(status);
        newLeads?.items?.set(currentLead?.id, currentLead);
        newLeads?.itemIds?.push(currentLead?.id);
        newLeads && total.set(status, newLeads);
      } else {
        (total.set(status, { items: new Map([[currentLead?.id, currentLead]]), itemIds: [currentLead?.id] }));
      }
      return total;
    }, new Map() as Map<string, { items: Map<string, any>; itemIds: string[] }>);
  }, [recordIndexKanbanFieldMetadataItem, leads]);

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setCurrentActiveLead(event?.active?.data?.current?.item);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    console.warn('🚀 ~ handleDragEnd ~ event:', event);
    setCurrentActiveLead(null);
  };

  const getContainerId = (item?: Active['data']) => {
    return item?.current?.container;
  };

  const handleDragOver = (event: DragOverEvent): any => {
    const { active, over } = event;
    const activeId = active?.id as string;
    const overId = over?.id as string;
    if (activeId === overId) {
      return null;
    }
    const activeContainer = getContainerId(active?.data);
    const overContainer = getContainerId(over?.data);
    const currentActive = newLeads?.get(activeContainer);
    const currentOver = newLeads?.get(overContainer);
    const currentActiveItem = currentActive?.items?.get(activeId);
    console.warn('🚀 ~ handleDragOver ~ currentActiveItem:', currentActiveItem);
    const currentOverItem = currentOver?.items?.get(overId);
    console.warn('🚀 ~ handleDragOver ~ currentOverItem:', currentOverItem);

    // const from = newLeads.get(fromContainerId);
    // const to = newLeads.get(toContainerId);

    // if (!from || !to) {
    //   return containers;
    // }

    // // Xoá item khỏi container gốc
    // const newFrom = from.filter(id => id !== itemId);

    // // Thêm vào container đích tại vị trí mới
    // const newTo = [...to];
    // if (typeof toIndex === 'number') {
    //   newTo.splice(toIndex, 0, itemId);
    // } else {
    //   newTo.push(itemId);
    // }

    // // Cập nhật lại map
    // const newContainers = new Map(containers);
    // newContainers.set(fromContainerId, newFrom);
    // newContainers.set(toContainerId, newTo);

    // return newContainers;
    // // newLeads.set()
    // console.log('🚀 ~ handleDragOver ~ over:', over);
    // console.log('🚀 ~ handleDragOver ~ active:', active);
  };

  return (
    <ScrollArea>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        measuring={{
          droppable: {
            strategy: MeasuringStrategy.Always,
          },
        }}
      >
        <div className="flex gap-4">
          <SortableContext items={(newLeads?.keys().toArray() ?? [])}>
            {recordIndexKanbanFieldMetadataItem?.options?.map((opt) => {
              const currentLeadsByOption = newLeads?.get(opt?.value);
              const currentLeadMap = currentLeadsByOption?.items;
              return (
                <SortableContext key={opt?.id} items={(currentLeadsByOption?.itemIds ?? [])}>
                  <KanbanSalesActivitiesWrapper
                    opt={opt}
                    size={currentLeadMap?.size ?? 0}
                  >
                    {currentLeadMap?.values()?.toArray()?.map((lead: any) => {
                      return (
                        <KanbanSalesActivities
                          key={lead?.id}
                          item={lead}
                          visibleFields={visibleFields}
                          objectMetadataItem={objectMetadataItem}
                          containerId={opt?.value}
                        />
                      );
                    })}
                  </KanbanSalesActivitiesWrapper>
                </SortableContext>

              );
            })}
          </SortableContext>
        </div>

        <DragOverlay
          zIndex={9999}
          dropAnimation={{
            duration: 0,
          }}
        >
          {currentActiveLead
            ? (
                <KanbanSalesActivities
                  key={1}
                  item={currentActiveLead}
                  visibleFields={visibleFields}
                  objectMetadataItem={objectMetadataItem}
                  isCursor
                />
              )
            : null}
        </DragOverlay>
      </DndContext>

      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
};

export default SalesActivitiesKanban;
