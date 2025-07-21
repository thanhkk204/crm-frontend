'use client';
import type { View } from '@/generated/graphql';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { Active, DragEndEvent, DragStartEvent, DropAnimation } from '@dnd-kit/core';
import type { FC } from 'react';
import updateOneRecord from '@/services/client/object/update-one-record';
import { closestCorners, defaultDropAnimationSideEffects, DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { get } from 'lodash-es';
import { useEffect, useMemo, useState } from 'react';
import { Portal } from '../ui/portal';
import KanbanSalesActivities from './kanban-sales-activities';
import KanbanSalesActivitiesWrapper from './kanban-sales-activities-wrapper';
// import { KanbanBoard } from '../kanban-demo/kanban-board';

type SalesActivitiesKanbanProps = {
  leads?: any[];
  objectMetadataItem?: ObjectMetadataItem;
  visibleFields?: FieldMetadataItem[];
  view?: View;
  reload?: () => void;
} & Pick<IColumnTableLeads, 'handleDelete' | 'handleForm'>;

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5',
      },
    },
  }),
};

type ITypeSales = Map<string, { items: Map<string, any>; itemIds: string[] }>;

const formatItems = (leads?: any[], recordIndexKanbanFieldMetadataItem?: FieldMetadataItem) => {
  return (leads ?? [])?.reduce((total: ITypeSales, current) => {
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
  }, new Map() as ITypeSales);
};

const SalesActivitiesKanban: FC<SalesActivitiesKanbanProps> = ({ objectMetadataItem, leads, view, visibleFields, reload }) => {
  const [sales, setSales] = useState<ITypeSales>(() => new Map());
  const [currentActiveLead, setCurrentActiveLead] = useState<any | null>(null);
  const [updateOneObject] = updateOneRecord('opportunities');

  const recordIndexKanbanFieldMetadataId = view?.kanbanFieldMetadataId;
  const recordIndexKanbanFieldMetadataItem = useMemo(() => {
    return (objectMetadataItem?.fields ?? [])?.find(
      field => field.id === recordIndexKanbanFieldMetadataId,
    );
  }, [recordIndexKanbanFieldMetadataId, objectMetadataItem?.fields]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const getContainerId = (item?: Active['data']) => {
    return item?.current?.containerId;
  };

  const handleDragStart = (event: DragStartEvent) => {
    setCurrentActiveLead(event?.active?.data?.current?.item);
  };

  const handleDragOver = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = active?.id as string;
    const overId = over?.id as string;
    if (activeId === overId || !overId) {
      return;
    }
    const containerActiveId = getContainerId(active?.data);
    const containerOverId = getContainerId(over?.data);
    const currentActive = sales?.get(containerActiveId);
    const currentOver = sales?.get(containerOverId);

    const indexActive = (currentActive?.itemIds ?? [])?.findIndex((item: string) => item === activeId);
    const indexOver = (currentOver?.itemIds ?? [])?.findIndex((item: string) => item === overId);

    if (indexActive !== -1 && indexOver !== -1 && currentActive && currentOver && containerActiveId !== containerOverId) {
      currentActive.itemIds[indexActive] = overId;
      currentOver.itemIds[indexOver] = activeId;
      currentActive?.items?.set(overId, over?.data?.current?.item);
      currentOver?.items?.set(activeId, active?.data?.current?.item);
      currentActive?.items?.delete(activeId);
      currentOver?.items?.delete(overId);
      sales.set(containerActiveId, currentActive);
      sales.set(containerOverId, currentOver);
      setSales(new Map(sales));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active } = event;
    updateOneObject({
      variables: {
        idToUpdate: active?.id as string,
        input: {
          [recordIndexKanbanFieldMetadataItem?.name ?? '']: getContainerId(active?.data),
          updatedAt: new Date(),
        },
      },
      onCompleted: () => {
        reload?.();
      },
    });

    setCurrentActiveLead(null);
  };

  useEffect(() => {
    if (leads && recordIndexKanbanFieldMetadataItem?.id) {
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setSales(
        formatItems(leads, recordIndexKanbanFieldMetadataItem),
      );
    }
  }, [leads, recordIndexKanbanFieldMetadataItem]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 h-full">
        {recordIndexKanbanFieldMetadataItem?.options?.map((opt) => {
          const currentLeadsByOption = sales?.get(opt?.value);
          const currentLeadMap = currentLeadsByOption?.items;
          const currentLeadMapIds = currentLeadsByOption?.itemIds;

          return (
            <KanbanSalesActivitiesWrapper
              key={opt?.id}
              opt={opt}
              size={currentLeadMap?.size ?? 0}
            >
              <SortableContext
                strategy={verticalListSortingStrategy}
                items={((currentLeadMapIds)) ?? []}
                id={opt?.value}
              >
                {currentLeadMapIds?.map((itemId: any) => {
                  const item = currentLeadMap?.get(itemId);
                  return (
                    <KanbanSalesActivities
                      key={itemId}
                      item={item}
                      visibleFields={visibleFields}
                      objectMetadataItem={objectMetadataItem}
                      containerId={opt?.value}
                    />
                  );
                })}
              </SortableContext>
            </KanbanSalesActivitiesWrapper>
          );
        })}
      </div>

      <Portal>
        <DragOverlay
          zIndex={9999}
          dropAnimation={dropAnimation}
        >
          {currentActiveLead
            ? (
                <KanbanSalesActivities
                  item={currentActiveLead}
                  visibleFields={visibleFields}
                  objectMetadataItem={objectMetadataItem}
                  isCursor
                />
              )
            : null}
        </DragOverlay>
      </Portal>
    </DndContext>
  );
};

export default SalesActivitiesKanban;
