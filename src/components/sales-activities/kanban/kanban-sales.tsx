import type {
  Active,
  DragEndEvent,
  DragStartEvent,
  DropAnimation,
} from '@dnd-kit/core';
import type { FC } from 'react';
import type { LeadsTableProps } from '../leads-table';
import type { ITypeSales } from '../sales-activities-kanban';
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
import { useCallback, useEffect, useState } from 'react';
import { Portal } from '@/components/ui/portal';
import { optionsStatusLead } from '@/configs/options/lead';
import {
  useKanbanPerformance,
  useMemoryOptimization,
  useOptimizedKanban,
} from '@/hooks/client/use-optimized-kanban';
import KanbanSaleItem from './kanban-sale-item';
import KanbanSalesWapper from './kanban-sales-wapper';

type KanbanSalesProps = {
  uploadPosition?: (
    saleId: string,
    newValue: string,
    newPosition: number,
  ) => void;
} & LeadsTableProps;

const formatItems = (leads?: any[]) => {
  return (leads ?? []).reduce((total: ITypeSales, current) => {
    const currentLead = current?.node;
    const leadId = currentLead?.id;
    const status = currentLead?.status;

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

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.7',
      },
    },
  }),
};

const KanbanSales: FC<KanbanSalesProps> = ({
  data: leads,
  loading: isLoading,
  uploadPosition,
  handleDelete,
  handleExportLead,
  handleForm,
  handleFormConversion,
  handleFormDetail,
}) => {
  const [sales, setSales] = useState<ITypeSales>(() => new Map());
  const [currentActiveLead, setCurrentActiveLead] = useState<any | null>(null);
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

  const formattedSales = useMemoizedContainerData(
    validateAndCleanSalesData(formatItems(leads)),
    [leads],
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
        const prevContainerId = currentItem?.status;

        if (currentContainerId && currentContainerId !== prevContainerId) {
          const currentContainer = sales?.get(currentContainerId);
          const index = currentContainer?.itemIds?.indexOf(activeId);
          uploadPosition?.(activeId, currentContainerId, index ?? 0);
        }

        setCurrentActiveLead(null);
      },
      [endDragMeasurement, getContainerId, sales, uploadPosition],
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

  useEffect(() => {
    if (isLoading || dragStateRef.current.isDragging) {
      return;
    }
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setSales(formattedSales);
  }, [formattedSales, isLoading, dragStateRef]);

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 h-full">
        {optionsStatusLead?.map((opt) => {
          const containerId = opt?.value;
          const current = sales.get(opt.value);
          const ids = current?.itemIds ?? [];
          const items = current?.items;
          return (
            <KanbanSalesWapper
              key={opt?.value}
              color={opt?.variant}
              label={opt?.label}
              size={0}
              value={opt?.value}
            >
              <SortableContext
                strategy={verticalListSortingStrategy}
                items={ids.length > 0 ? ids : ['__placeholder__']}
                id={containerId}
                disabled={isLoading}
              >
                {ids.length > 0 ? (
                  ids.map((itemId, index) => {
                    const item = items?.get(itemId);
                    // Ensure unique key by combining itemId with container and index
                    const uniqueKey = `${opt.value}-${itemId}-${index}`;
                    return (
                      <KanbanSaleItem
                        key={uniqueKey}
                        item={item}
                        containerId={containerId}
                        handleDelete={handleDelete}
                        handleExportLead={handleExportLead}
                        handleForm={handleForm}
                        handleFormConversion={handleFormConversion}
                        handleFormDetail={handleFormDetail}
                      />
                    );
                  })
                ) : (
                  <div className="min-h-[40px] px-2 py-2 text-gray-400 text-sm italic opacity-50">
                    Kéo vào đây
                  </div>
                )}
              </SortableContext>
            </KanbanSalesWapper>
          );
        })}
      </div>

      <Portal>
        <DragOverlay zIndex={9999} dropAnimation={dropAnimation}>
          {currentActiveLead && (
            <KanbanSaleItem item={currentActiveLead} isCursor />
          )}
        </DragOverlay>
      </Portal>
    </DndContext>
  );
};

export default KanbanSales;
