import type { SelectScrollBaseProps } from '@/types/default';
import { optionsPriorityLead } from '@/configs/options/lead';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollPriorityLead = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={optionsPriorityLead}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollPriorityLead;
