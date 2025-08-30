'use client';
import type { FieldMetadataItemOption } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';
import { useDroppable } from '@dnd-kit/core';
import TitleWithDescription from '../design/title-with-description';
import { SelectDisplay } from '../settings/fields/display/select-display';
import { Card, CardContent, CardTitle } from '../shadcn-ui/card';

type KanbanSalesActivitiesWrapperProps = {
  opt?: FieldMetadataItemOption;
  size?: number;
} & PropsWithChildren;

const KanbanSalesActivitiesWrapper: FC<KanbanSalesActivitiesWrapperProps> = ({
  children,
  opt,
  size,
}) => {
  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: opt?.value ?? '',
    data: {
      type: 'Container',
    },
  });
  return (
    <Card className="min-w-[250px] max-w-[200px] p-2 pb-0 rounded h-auto flex flex-col kanban-container">
      <CardTitle className="pb-2 border-b flex items-center gap-2">
        <SelectDisplay color={opt?.color} label={opt?.label ?? ''} />
        <TitleWithDescription className="text-xs">{size}</TitleWithDescription>
      </CardTitle>

      <CardContent className="p-0 py-2 flex-1">
        <div
          ref={setDroppableRef}
          className={cn(
            'space-y-2 h-full min-h-[100px] drop-zone transition-all duration-200',
            isOver
            && 'is-over bg-blue-50/50 border-2 border-dashed border-blue-300',
          )}
        >
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default KanbanSalesActivitiesWrapper;
