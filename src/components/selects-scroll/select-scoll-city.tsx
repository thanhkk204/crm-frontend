import type { SelectScrollBaseProps } from '@/types/default';
import { optionsCityLead } from '@/configs/options/options-city-lead';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollCity = <T extends boolean>({ name, label, placeholder, ...props }: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={optionsCityLead}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollCity;
