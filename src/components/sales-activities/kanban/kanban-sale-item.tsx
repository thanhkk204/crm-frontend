import type { CSSProperties, FC } from 'react';
import type { LeadsTableProps } from '../leads-table';
import type { Lead } from '@/generated/graphql';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useMemo } from 'react';
import { CurrencyDisplay } from '@/components/settings/fields/display/currency-display';
import { SelectDisplay } from '@/components/settings/fields/display/select-display';
import TextDisplay from '@/components/settings/fields/display/text-display';
import { Card, CardContent, CardFooter } from '@/components/shadcn-ui/card';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionDownload from '@/components/table-actions/action-download';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionUserConversion from '@/components/table-actions/action-user-conversion';
import ActionWapper from '@/components/table-actions/action-wapper';
import AvatarChip from '@/components/ui/avatar-chip';
import IconMapping from '@/components/ui/icon-mapping';
import {
  optionsIndustry,
  optionsPriorityLead,
  optionsTagsLead,
} from '@/configs/options/lead';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/date/date';
import { joinFullName } from '@/utils/functions';

type KanbanSaleItemProps = {
  item?: Lead;
  isCursor?: boolean;
  containerId?: string;
  isChecked?: boolean;
  onChecked?: () => void;
} & Pick<
  LeadsTableProps,
  | 'handleDelete'
  | 'handleExportLead'
  | 'handleForm'
  | 'handleFormConversion'
  | 'handleFormDetail'
>;

const KanbanSaleItem: FC<KanbanSaleItemProps> = ({
  item,
  containerId,
  isCursor,
  handleDelete,
  handleExportLead,
  handleForm,
  handleFormConversion,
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

  const currentPriority = useMemo(
    () =>
      optionsPriorityLead?.find(
        priority => priority?.value === item?.priority,
      ),
    [item],
  );
  const currentIndustry = useMemo(
    () =>
      optionsIndustry?.find(
        industry => industry?.value === (item?.industry as unknown as string),
      ),
    [item],
  );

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
              name={item?.name ?? ''}
              placeholderColorSeed={item?.id}
              avatarUrl={item?.avatarUrl ?? ''}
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
                icon="IconBriefcase"
                size={16}
              />
              <TextDisplay text={currentIndustry?.label ?? '-'} />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconAddressBook"
                size={16}
              />
              <TextDisplay text={item?.jobTitle ?? '-'} />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconPhone"
                size={16}
              />
              <TextDisplay text={item?.phone ?? '-'} />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconMail"
                size={16}
              />
              <TextDisplay text={item?.email ?? '-'} />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconCurrencyDong"
                size={16}
              />
              <CurrencyDisplay
                currencyValue={{ amountMicros: item?.expectedValue ?? 0 }}
              />
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconTags"
                size={16}
              />
              <div className="flex items-center flex-wrap gap-1">
                {(item?.tags ?? [])?.map((item) => {
                  const currentTag = optionsTagsLead?.find(
                    tag => tag?.value === item,
                  );
                  return (
                    <SelectDisplay
                      key={item}
                      label={currentTag?.label ?? ''}
                      color={currentTag?.color}
                    />
                  );
                })}
                {(item?.tags ?? [])?.length <= 0 && '-'}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <IconMapping
                className="text-gray-400 flex-shrink-0"
                icon="IconCalendarEvent"
                size={16}
              />
              <TextDisplay
                text={item?.createdAt ? formatDate(item?.createdAt) : '-'}
              />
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
          </div>
        </CardContent>

        <CardFooter className="p-2 border-t">
          <ActionWapper>
            <ActionEye values={item as Lead} onClick={handleFormDetail} />
            <ActionEdit values={item as Lead} onClick={handleForm} />
            <ActionDownload values={item as Lead} onClick={handleExportLead} />
            <ActionUserConversion
              values={item as Lead}
              onClick={handleFormConversion}
            />
            <ActionDelete values={item?.id as string} onClick={handleDelete} />
          </ActionWapper>
        </CardFooter>
      </Card>
    </div>
  );
};

export default KanbanSaleItem;
