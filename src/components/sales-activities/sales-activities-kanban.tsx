'use client';
import type {
  Active,
  DragEndEvent,
  DragStartEvent,
  DropAnimation,
} from '@dnd-kit/core';
import type { FC } from 'react';
import type { View } from '@/generated/graphql';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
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
import { useCallback, useEffect, useMemo, useState } from 'react';
import { OBJECTS_HARD } from '@/constants/object';
import {
  useKanbanPerformance,
  useMemoryOptimization,
  useOptimizedKanban,
} from '@/hooks/client/use-optimized-kanban';
import updateOneRecord from '@/services/client/object/update-one-record';
import { checkboxValueSelected } from '@/utils/clients/control-form-selected';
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
  isLoading?: boolean;
} & Pick<IColumnSalesActivities, 'handleDelete' | 'handleForm'>;

export type ITypeSales = Map<
  string,
  { items: Map<string, any>; itemIds: string[] }
>;

// Utility function to ensure data integrity
const validateAndCleanSalesData = (sales: ITypeSales): ITypeSales => {
  const cleanedSales = new Map<
    string,
    { items: Map<string, any>; itemIds: string[] }
  >();

  sales.forEach((container, status) => {
    const originalLength = container.itemIds.length;
    const uniqueIds = Array.from(new Set(container.itemIds)); // Remove duplicates

    // Debug: Log if duplicates were found
    if (originalLength !== uniqueIds.length) {
      console.warn(`Duplicate keys found in container ${status}:`, {
        original: container.itemIds,
        cleaned: uniqueIds,
        duplicates: container.itemIds.filter(
          (id, index) => container.itemIds.indexOf(id) !== index,
        ),
      });
    }

    const validItems = new Map<string, any>();

    // Only keep items that exist in both itemIds and items Map
    uniqueIds.forEach((id) => {
      if (container.items.has(id)) {
        validItems.set(id, container.items.get(id));
      }
    });

    cleanedSales.set(status, {
      items: validItems,
      itemIds: Array.from(validItems.keys()), // Ensure consistency
    });
  });

  return cleanedSales;
};

const formatItems = (leads?: any[], nameRecordIndexKanban?: string) => {
  return (leads ?? []).reduce((total: ITypeSales, current) => {
    const currentLead = current?.node;
    const leadId = currentLead?.id;
    const status = get(currentLead, nameRecordIndexKanban ?? '');

    // Skip if no valid ID or status
    if (!leadId || !status) {
      return total;
    }

    if (total.has(status)) {
      const existingContainer = total.get(status);
      if (existingContainer && !existingContainer.items.has(leadId)) {
        // Only add if not already exists
        existingContainer.items.set(leadId, currentLead);
        existingContainer.itemIds.push(leadId);
      }
    } else {
      total.set(status, {
        items: new Map([[leadId, currentLead]]),
        itemIds: [leadId],
      });
    }
    return total;
  }, new Map());
};

// Highly optimized drop animation
const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.7',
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
  isLoading,
}) => {
  const [selectedRows, setSelectedRows] = useState(
    (): ReadonlySet<string> => new Set(),
  );
  const [sales, setSales] = useState<ITypeSales>(() => new Map());
  const [currentActiveLead, setCurrentActiveLead] = useState<any | null>(null);
  const [updateOneObject, { loading }] = updateOneRecord(nameSingular);

  // Performance optimization hooks
  const {
    dragStateRef,
    createOptimizedDragOver,
    createDebouncedDragEnd,
    createOptimizedDragStart,
    useMemoizedContainerData,
  } = useOptimizedKanban({
    throttleMs: 16, // 60fps
    debounceMs: 50, // Faster response
    maxUpdatesPerSecond: 120, // Higher limit for smooth experience
  });

  const { startDragMeasurement, endDragMeasurement } = useKanbanPerformance();
  const { registerCleanup } = useMemoryOptimization();

  // Cleanup on unmount
  useEffect(() => registerCleanup(), [registerCleanup]);

  const recordIndexKanbanFieldMetadataItem = useMemo(() => {
    return objectMetadataItem?.fields?.find(
      f => f.id === view?.kanbanFieldMetadataId,
    );
  }, [objectMetadataItem?.fields, view?.kanbanFieldMetadataId]);

  const nameRecordIndexKanban = recordIndexKanbanFieldMetadataItem?.name ?? '';

  // Memoized formatted sales data
  const formattedSales = useMemoizedContainerData(
    validateAndCleanSalesData(formatItems(leads, nameRecordIndexKanban)),
    [leads, nameRecordIndexKanban],
  );

  useEffect(() => {
    if (isLoading || dragStateRef.current.isDragging) {
      return;
    }
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setSales(formattedSales);
  }, [formattedSales, isLoading, dragStateRef]);

  // Optimized sensors with better activation constraints
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
        delay: 80,
        tolerance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const getContainerId = useCallback(
    (item?: Active['data']) => item?.current?.containerId,
    [],
  );

  // Optimized drag handlers
  const handleDragStart = createOptimizedDragStart(
    useCallback(
      (event: DragStartEvent) => {
        startDragMeasurement();
        const activeId = event?.active?.id;
        if (activeId === currentActiveLead?.id) {
          return;
        }
        const activeItem = event?.active?.data?.current?.item;
        setCurrentActiveLead(activeItem);
      },
      [currentActiveLead?.id, startDragMeasurement],
    ),
  );

  const handleDragEnd = createDebouncedDragEnd(
    useCallback(
      ({ active }: DragEndEvent) => {
        endDragMeasurement();
        const currentItem = active.data.current?.item;
        const activeId = active?.id as string;
        const currentContainerId = getContainerId(active.data);
        const prevContainerId = get(currentItem, nameRecordIndexKanban);

        if (currentContainerId && currentContainerId !== prevContainerId) {
          const currentContainer = sales?.get(currentContainerId);
          const index = currentContainer?.itemIds?.indexOf(activeId);
          updateOneObject({
            variables: {
              idToUpdate: activeId,
              input: {
                [nameRecordIndexKanban]: currentContainerId,
                updatedAt: new Date(),
                ...(index !== -1 && { position: index }),
              },
            },
            onCompleted: () => reload?.(),
          });
        }

        setCurrentActiveLead(null);
      },
      [
        endDragMeasurement,
        getContainerId,
        nameRecordIndexKanban,
        sales,
        updateOneObject,
        reload,
      ],
    ),
  );

  const handleDragOver = createOptimizedDragOver(
    useCallback(
      ({ active, over }: DragEndEvent) => {
        const activeId = active?.id as string;
        const overId = over?.id as string;
        if (!over || activeId === overId) {
          return;
        }

        const overType = over?.data?.current?.type;
        const isOverContainer = overType === 'Container';
        const fromId = getContainerId(active.data);
        const toId = !isOverContainer ? getContainerId(over.data) : over?.id;

        const from = sales.get(fromId)!;
        const to = sales.get(toId) || {
          items: new Map(),
          itemIds: [] as string[],
        };

        const item = from?.items?.get(activeId);
        if (!item) {
          return;
        }

        // Optimized state update with minimal cloning
        setSales((prevSales) => {
          const newSales = new Map(prevSales);
          const newFrom = { ...from };
          const newTo = { ...to };

          if (isOverContainer) {
            newFrom.items = new Map(from.items);
            newFrom.items.delete(activeId);
            newFrom.itemIds = from.itemIds.filter(id => id !== activeId);

            newTo.items = new Map(to.items);
            newTo.items.set(activeId, item);
            // Ensure no duplicates in itemIds
            newTo.itemIds = [
              ...new Set([
                ...to.itemIds.filter(id => id !== activeId),
                activeId,
              ]),
            ];
          } else {
            const fromIdx = from.itemIds.indexOf(activeId);
            const toIdx = to.itemIds.indexOf(overId);
            if (fromIdx === -1 || toIdx === -1) {
              return prevSales;
            }

            newFrom.items = new Map(from.items);
            newFrom.items.delete(activeId);
            newFrom.itemIds = [...from.itemIds];
            newFrom.itemIds.splice(fromIdx, 1);

            newTo.items = new Map(to.items);
            newTo.items.set(activeId, item);
            newTo.itemIds = [...to.itemIds];
            newTo.itemIds.splice(toIdx, 0, activeId);
            // Remove any potential duplicates
            newTo.itemIds = [...new Set(newTo.itemIds)];
          }

          newSales.set(fromId, newFrom);
          newSales.set(toId, newTo);

          // Final validation to ensure data integrity
          return validateAndCleanSalesData(newSales);
        });
      },
      [getContainerId, sales],
    ),
  );

  // Memoized container options
  const containerOptions = useMemoizedContainerData(
    recordIndexKanbanFieldMetadataItem?.options ?? [],
    [recordIndexKanbanFieldMetadataItem?.options],
  );

  // Memoized checkbox handler
  const handleCheckboxChange = useCallback(
    (itemId: string) => {
      const data = checkboxValueSelected(Array.from(selectedRows), itemId);
      setSelectedRows(new Set(data));
    },
    [selectedRows],
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 h-full">
        {containerOptions.map((opt) => {
          const current = sales.get(opt.value);
          const ids = current?.itemIds ?? [];
          const items = current?.items;

          return (
            <KanbanSalesActivitiesWrapper
              key={opt.id}
              opt={opt}
              size={items?.size ?? 0}
            >
              <SortableContext
                strategy={verticalListSortingStrategy}
                items={ids.length > 0 ? ids : ['__placeholder__']}
                id={opt.value}
                disabled={loading || isLoading}
              >
                {ids.length > 0 ? (
                  ids.map((itemId, index) => {
                    const item = items?.get(itemId);
                    // Ensure unique key by combining itemId with container and index
                    const uniqueKey = `${opt.value}-${itemId}-${index}`;
                    return (
                      <KanbanSalesActivities
                        key={uniqueKey}
                        item={item}
                        visibleFields={visibleFields}
                        objectMetadataItem={objectMetadataItem}
                        containerId={opt.value}
                        isChecked={selectedRows.has(itemId)}
                        onChecked={() => handleCheckboxChange(itemId)}
                      />
                    );
                  })
                ) : (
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
