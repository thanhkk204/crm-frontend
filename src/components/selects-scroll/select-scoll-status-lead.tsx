import type { SelectScrollBaseProps } from '@/types/default';
import { optionsStatusLead } from '@/configs/options/lead';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollStatusLead = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={optionsStatusLead}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollStatusLead;
