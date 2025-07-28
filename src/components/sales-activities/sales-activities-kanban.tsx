'use client';
import type { View } from '@/generated/graphql';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { Active, DragEndEvent, DragStartEvent, DropAnimation } from '@dnd-kit/core';
import type { FC } from 'react';
import { OBJECTS_HARD } from '@/constants/object';
import updateOneRecord from '@/services/client/object/update-one-record';
import { checkboxValueSelected } from '@/utils/clients/control-form-selected';
import {
  defaultDropAnimationSideEffects,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { get } from 'lodash-es';
import { useEffect, useMemo, useState } from 'react';
import { Portal } from '../ui/portal';
import KanbanSalesActivities from './kanban-sales-activities';
import KanbanSalesActivitiesWrapper from './kanban-sales-activities-wrapper';

export type SalesActivitiesKanbanProps = {
  leads?: any[];
  objectMetadataItem?: ObjectMetadataItem;
  visibleFields?: FieldMetadataItem[];
  view?: View;
  reload?: () => void;
  nameSingular?: string;
} & Pick<IColumnSalesActivities, 'handleDelete' | 'handleForm'>;

export type ITypeSales = Map<string, { items: Map<string, any>; itemIds: string[] }>;

const formatItems = (
  leads?: any[],
  nameRecordIndexKanban?: string,
) => {
  return (leads ?? []).reduce((total: ITypeSales, current) => {
    const currentLead = current?.node;
    const status = get(currentLead, nameRecordIndexKanban ?? '');
    if (total.has(status)) {
      const newLeads = total.get(status);
      newLeads?.items?.set(currentLead?.id, currentLead);
      newLeads?.itemIds?.push(currentLead?.id);
      newLeads && total.set(status, newLeads);
    } else {
      total.set(status, {
        items: new Map([[currentLead?.id, currentLead]]),
        itemIds: [currentLead?.id],
      });
    }
    return total;
  }, new Map());
};

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5',
      },
    },
  }),
};

const SalesActivitiesKanban: FC<SalesActivitiesKanbanProps> = ({
  objectMetadataItem,
  leads,
  view,
  visibleFields,
  reload,
  nameSingular = OBJECTS_HARD.OPPORTUNITIES,
}) => {
  const [selectedRows, setSelectedRows] = useState((): ReadonlySet<string> => new Set());
  const [sales, setSales] = useState<ITypeSales>(() => new Map());
  const [currentActiveLead, setCurrentActiveLead] = useState<any | null>(null);
  const [updateOneObject, { loading }] = updateOneRecord(nameSingular);

  const recordIndexKanbanFieldMetadataItem = useMemo(() => {
    return objectMetadataItem?.fields?.find(f => f.id === view?.kanbanFieldMetadataId);
  }, [objectMetadataItem?.fields, view?.kanbanFieldMetadataId]);

  const nameRecordIndexKanban = recordIndexKanbanFieldMetadataItem?.name ?? '';

  // Chuyển sang dùng useMemo để tránh update vòng lặp
  const formattedSales = useMemo(() => {
    return formatItems(leads, nameRecordIndexKanban);
  }, [leads, nameRecordIndexKanban]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setSales(formattedSales);
  }, [formattedSales]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 1 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const getContainerId = (item?: Active['data']) => item?.current?.containerId;

  const handleDragStart = (event: DragStartEvent) => {
    setCurrentActiveLead(event?.active?.data?.current?.item);
  };

  const handleDragEnd = ({ active }: DragEndEvent) => {
    const currentItem = active.data.current?.item;
    const currentContainerId = getContainerId(active.data);
    const prevContainerId = get(currentItem, nameRecordIndexKanban);

    if (currentContainerId && currentContainerId !== prevContainerId) {
      updateOneObject({
        variables: {
          idToUpdate: active.id as string,
          input: {
            [nameRecordIndexKanban]: currentContainerId,
            updatedAt: new Date(),
          },
        },
        onCompleted: () => reload?.(),
      });
    }

    setCurrentActiveLead(null);
  };

  const handleDragOver = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) {
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;
    const fromId = getContainerId(active.data);
    const toId = getContainerId(over.data);

    const isOverContainer = over?.data?.current?.type === 'Container';

    if (!fromId || !toId || !sales.has(fromId)) {
      return;
    }

    const from = sales.get(fromId)!;
    const to = sales.get(toId) ?? { items: new Map(), itemIds: [] as string[] };

    const item = from.items.get(activeId);
    if (!item) {
      return;
    }

    const newSales = new Map(sales);

    if (isOverContainer || fromId !== toId) {
      from.items.delete(activeId);
      from.itemIds = from.itemIds.filter(id => id !== activeId);

      to.items.set(activeId, item);
      to.itemIds.push(activeId);

      newSales.set(fromId, { ...from });
      newSales.set(toId, { ...to });
    } else {
      const fromIdx = from.itemIds.indexOf(activeId);
      const toIdx = to.itemIds.indexOf(overId);
      if (fromIdx === -1 || toIdx === -1) {
        return;
      }

      const reordered = [...from.itemIds];
      reordered.splice(fromIdx, 1);
      reordered.splice(toIdx, 0, activeId);

      newSales.set(fromId, { ...from, itemIds: reordered });
    }

    setSales(newSales);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 h-full">
        {recordIndexKanbanFieldMetadataItem?.options?.map((opt) => {
          const current = sales.get(opt.value);
          const ids = current?.itemIds ?? [];
          const items = current?.items;

          return (
            <KanbanSalesActivitiesWrapper key={opt.id} opt={opt} size={items?.size ?? 0}>
              <SortableContext
                strategy={verticalListSortingStrategy}
                items={ids.length > 0 ? ids : ['__placeholder__']}
                id={opt.value}
                disabled={loading}
              >
                {ids.length > 0
                  ? (
                      ids.map((itemId) => {
                        const item = items?.get(itemId);
                        return (
                          <KanbanSalesActivities
                            key={itemId}
                            item={item}
                            visibleFields={visibleFields}
                            objectMetadataItem={objectMetadataItem}
                            containerId={opt.value}
                            isChecked={selectedRows.has(itemId)}
                            onChecked={() => {
                              const data = checkboxValueSelected(Array.from(selectedRows), itemId);
                              setSelectedRows(new Set(data));
                            }}
                          />
                        );
                      })
                    )
                  : (
                      <div className="min-h-[40px] px-2 py-2 text-gray-400 text-sm italic opacity-50">
                        Kéo vào đây
                      </div>
                    )}
              </SortableContext>
            </KanbanSalesActivitiesWrapper>
          );
        })}
      </div>

      <Portal>
        <DragOverlay zIndex={9999} dropAnimation={dropAnimation}>
          {currentActiveLead && (
            <KanbanSalesActivities
              item={currentActiveLead}
              visibleFields={visibleFields}
              objectMetadataItem={objectMetadataItem}
              isCursor
            />
          )}
        </DragOverlay>
      </Portal>
    </DndContext>
  );
};

export default SalesActivitiesKanban;
