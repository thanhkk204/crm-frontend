import type { FieldMetadataItemOption } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { useDroppable } from '@dnd-kit/core';
import TitleWithDescription from '../design/title-with-description';
import { SelectDisplay } from '../settings/fields/display/select-display';
import { Card, CardContent, CardTitle } from '../shadcn-ui/card';

type KanbanSalesActivitiesWrapperProps = {
  opt?: FieldMetadataItemOption;
  size?: number;
} & PropsWithChildren;

const KanbanSalesActivitiesWrapper: FC<KanbanSalesActivitiesWrapperProps> = ({ children, opt, size }) => {
  const {
    setNodeRef,
  } = useDroppable({ id: opt?.id ?? '', data: { opt, type: 'Column' } });

  return (
    <div ref={setNodeRef} className="h-auto">
      <Card className="min-w-[250px] max-w-[200px] p-2 pb-0 rounded h-full">
        <CardTitle className="pb-2 border-b flex items-center gap-2">
          <SelectDisplay color={opt?.color} label={opt?.label ?? ''} />
          <TitleWithDescription className="text-xs">{size}</TitleWithDescription>
        </CardTitle>

        <CardContent className="p-0 py-2 space-y-2">
          {children}
        </CardContent>
      </Card>
    </div>
  );
};

export default KanbanSalesActivitiesWrapper;
