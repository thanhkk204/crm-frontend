import type { SelectScrollBaseProps } from '@/types/default';
import { optionSourceLead } from '@/configs/options/lead';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollSourceLead = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={optionSourceLead}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollSourceLead;
