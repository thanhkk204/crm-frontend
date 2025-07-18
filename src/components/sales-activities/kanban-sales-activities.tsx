import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { FC } from 'react';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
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
};

const KanbanSalesActivities: FC<KanbanSalesActivitiesProps> = ({ item, visibleFields, objectMetadataItem, isCursor, containerId }) => {
  const {
    isDragging,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: item?.id ?? '', data: { item, type: 'Item', containerId } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition: transition || undefined,
    opacity: isDragging ? '0.5' : '1',
    cursor: isCursor ? 'grabbing' : 'grab',
  };

  return (

    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <Card
        key={item?.id}
        className="rounded p-2 select-none group"

      >
        <div className="flex items-center justify-between gap-2">
          <AvatarChip
            name={item?.name}
            placeholderColorSeed={item?.id}
            avatarUrl={item?.avatarUrl}
          />
          <CheckboxField
            className="group-hover:opacity-100 group-hover:visible opacity-0 invisible transition-opacity duration-200"
            checked={false}
          />
        </div>

        <div className="space-y-2 mt-3">
          {(visibleFields ?? [])?.map((field) => {
            const isLabelIdentifier = isLabelIdentifierField({
              fieldMetadataItem: {
                id: item.id,
                name: item.name,
              },
              objectMetadataItem: objectMetadataItem || { labelIdentifierFieldMetadataId: '' },
            });
            return (
              <div className="flex items-center gap-3" key={field?.id}>
                <IconMapping className="text-gray-400" icon={field?.icon as any} size={16} />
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
                  isLabelIdentifier={isLabelIdentifier}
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
