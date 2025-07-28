import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { CSSProperties, FC } from 'react';
import { cn } from '@/utils/cn';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useMemo } from 'react';
import CheckboxField from '../custom-fields/control-field/checkbox-field';
import TextDescription from '../design/text-description';
import FieldDisplay from '../settings/fields/display/field-display';
import { Card } from '../shadcn-ui/card';
import AvatarChip from '../ui/avatar-chip';
import IconMapping from '../ui/icon-mapping';

type KanbanSalesActivitiesProps = {
  item?: any;
  visibleFields?: FieldMetadataItem[];
  objectMetadataItem?: ObjectMetadataItem;
  isCursor?: boolean;
  containerId?: string;
  isChecked?: boolean;
  onChecked?: () => void;
};

const KanbanSalesActivities: FC<KanbanSalesActivitiesProps> = ({ item, visibleFields, objectMetadataItem, isCursor, containerId, isChecked, onChecked }) => {
  const {
    isDragging,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: item?.id ?? '', data: { item, type: 'Item', containerId } });

  const { fieldLabel, fields } = useMemo(() => {
    return (visibleFields ?? [])?.reduce((total, current) => {
      const isLabelIdentifier = current?.isLabelIdentifier;
      if (isLabelIdentifier) {
        total.fieldLabel = current;
      } else {
        total.fields.push(current);
      }
      return total;
    }, { fields: [] } as { fieldLabel?: FieldMetadataItem; fields: FieldMetadataItem[] });
  }, [visibleFields]);
  const label = item?.[fieldLabel?.name ?? ''];

  const style = {
    transform: CSS.Translate.toString(transform),
    transition: transition || undefined,
    opacity: isDragging ? '0.5' : '1',
    cursor: isCursor ? 'grabbing' : 'grab',
  };

  return (

    <div
      ref={setNodeRef}
      style={style as CSSProperties}
      {...attributes}
      {...listeners}
    >
      <Card
        key={item?.id}
        className="rounded p-2 select-none group"

      >
        <div className="flex items-center justify-between gap-2">
          <AvatarChip
            name={label}
            placeholderColorSeed={item?.id}
            avatarUrl={item?.avatarUrl}
            limit={1}
          />
          <CheckboxField
            className={cn('transition-opacity duration-200', !isChecked && 'group-hover:opacity-100 group-hover:visible opacity-0 invisible')}
            checked={isChecked}
            onClick={() => {
              onChecked?.();
            }}
          />
        </div>

        <div className="space-y-2 mt-3">
          {(fields ?? [])?.map((field) => {
            return (
              <div className="flex items-center gap-3" key={field?.id}>
                <IconMapping className="text-gray-400 flex-shrink-0" icon={field?.icon as any} size={16} />
                <FieldDisplay
                  field={field}
                  data={item}
                  nameSingular={objectMetadataItem?.nameSingular ?? ''}
                  emptyValue={(
                    <TextDescription
                      className="text-gray-300"
                    >
                      {field?.label}
                    </TextDescription>
                  )}
                  isLabelIdentifier={field?.isLabelIdentifier ?? false}
                />
              </div>
            );
          })}

        </div>
      </Card>
    </div>

  );
};

export default KanbanSalesActivities;
