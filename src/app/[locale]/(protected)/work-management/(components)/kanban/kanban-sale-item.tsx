/* eslint-disable style/indent */
import type { LeadsTableProps } from '@/components/sales-activities/leads-table';
import type { Lead, Task } from '@/generated/graphql';
import type { CSSProperties, FC } from 'react';
import TextDescription from '@/components/design/text-description';
import { SelectDisplay } from '@/components/settings/fields/display/select-display';
import TextDisplay from '@/components/settings/fields/display/text-display';
import { Card, CardContent, CardFooter } from '@/components/shadcn-ui/card';
import { Progress } from '@/components/shadcn-ui/progress';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionWapper from '@/components/table-actions/action-wapper';
import AvatarChip from '@/components/ui/avatar-chip';
import IconMapping from '@/components/ui/icon-mapping';
import { optionsTaskPriority, optionsTaskType } from '@/configs/options/task';
import { getValueTask } from '@/utils/clients/get-value-task';
import { cn } from '@/utils/cn';
import { formatDate, isBeforeDate } from '@/utils/date/date';
import { joinFullName } from '@/utils/functions';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { IconAlertSquareRounded } from '@tabler/icons-react';
import { useMemo } from 'react';

type KanbanSaleItemProps = {
  item?: Task;
  isCursor?: boolean;
  containerId?: string;
  isChecked?: boolean;
  onChecked?: () => void;
} & Pick<LeadsTableProps, 'handleDelete' | 'handleForm' | 'handleFormDetail'>;

const KanbanSaleItem: FC<KanbanSaleItemProps> = ({
  item,
  containerId,
  isCursor,
  handleDelete,
  handleForm,
  handleFormDetail,
}) => {
  const {
    isDragging,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: item?.id ?? '',
    data: { item, type: 'Item', containerId },
  });

  const { title } = getValueTask(item ?? {});
  const currentPriority = useMemo(() => {
    return optionsTaskPriority?.find(
      opt => opt?.value === item?.priority,
    );
  }, [item?.priority]);
  const currentType = useMemo(() => {
    return optionsTaskType?.find(
      opt => opt?.value === item?.type,
    );
  }, [item?.type]);
  const isDueAt = item?.dueAt ? isBeforeDate(item?.dueAt, new Date()) : false;

  const style: CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition: transition || 'all 200ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    opacity: isDragging ? '0.6' : '1',
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('kanban-item', isDragging && 'is-dragging')}
      {...attributes}
    >
      <Card
        key={item?.id}
        className={cn(
          'rounded select-none group transition-all duration-200',
          isDragging && 'shadow-lg bg-white border-blue-200',
          isCursor && 'shadow-xl',
        )}
      >
        <CardContent className="p-2" {...listeners}>
          <div className="flex items-center justify-between gap-2">
            <AvatarChip
              name={item?.title ?? ''}
              placeholderColorSeed={item?.id}
              // avatarUrl={item?.avatarUrl ?? ''}
              limit={1}
            />
            <SelectDisplay
              color={currentPriority?.color}
              label={currentPriority?.label ?? ''}
            />
          </div>

          <div className="space-y-2 mt-3">
            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconCalendarEvent"
                size={16}
              />
              <TextDisplay text={item?.dueAt ? formatDate(item?.dueAt) : '-'} />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconUser"
                size={16}
              />
              {item?.assignee
                ? (
                  <AvatarChip
                    name={joinFullName(item?.assignee)}
                    placeholderColorSeed={item?.id}
                    avatarUrl={item?.assignee?.avatarUrl ?? ''}
                    limit={1}
                  />
                )
                : (
                  '-'
                )}
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconCubeUnfolded"
                size={16}
              />
              <SelectDisplay
                color={currentType?.color}
                label={currentType?.label ?? ''}
              />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconBrandFramer"
                size={16}
              />
              <TextDisplay text={title || '-'} />
            </div>
          </div>

          <div className="space-y-1 my-1">
            <div className="flex items-center justify-between gap-1">
              <TextDescription
                className="text-xs"
              >
                Tiến độ
              </TextDescription>
              <TextDescription
                className="text-xs"
              >
                0%
              </TextDescription>
            </div>
            <Progress />
          </div>

          {isDueAt && (
            <div className="flex items-center gap-1 text-red-500">
              <IconAlertSquareRounded size={14} />
              <span className="text-xs">Quá hạn</span>
            </div>
          )}
        </CardContent>

        <CardFooter className="p-2 border-t">
          <ActionWapper>
            <ActionEye values={item as Lead} onClick={handleFormDetail} />
            <ActionEdit values={item as Lead} onClick={handleForm} />
            <ActionDelete values={item?.id as string} onClick={handleDelete} />
          </ActionWapper>
        </CardFooter>
      </Card>
    </div>
  );
};

export default KanbanSaleItem;
