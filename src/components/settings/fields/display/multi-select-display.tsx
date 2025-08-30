import type { IOptionSelect } from '@/types/fields';
import type { FieldMultiSelectValue } from '@/types/record-fields/FieldMetadata';
import { SelectDisplay } from './select-display';

export const MultiSelectDisplay = ({
  values,
  options,
}: {
  values: FieldMultiSelectValue | undefined;
  options: IOptionSelect[];
}) => {
  const selectedOptions = (
    values
      ? options?.filter(option => values.includes(option?.value as string))
      : []
  ) as any[];

  if (!selectedOptions) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 justify-start max-w-full overflow-hidden w-full">
      {selectedOptions.map((selectedOption: any, index) => {
        const key = `${selectedOption?.label}${index}`;
        return (
          <SelectDisplay
            key={key}
            color={selectedOption?.color}
            label={selectedOption?.label}
            Icon={selectedOption.Icon ?? undefined}
          />
        );
      })}
    </div>
  );
};
