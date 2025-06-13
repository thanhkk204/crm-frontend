import type { FieldArrayValue } from '@/types/record-fields/FieldMetadata';
import Chip from '@/components/ui/Chip';

type ArrayDisplayProps = {
  value: FieldArrayValue;
};

export const ArrayDisplay = ({ value }: ArrayDisplayProps) => {
  return (
    <div className="flex items-center gap-1">
      {value?.map((item, index) => {
        const key = `${item}-${index}`;
        return (
          <Chip
            key={key}
            label={item}
          />
        );
      })}
    </div>
  );
};
