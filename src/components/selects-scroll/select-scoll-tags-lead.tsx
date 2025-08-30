import type { SelectScrollBaseProps } from '@/types/default';
import { optionsTagsLead } from '@/configs/options/lead';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollTagsLead = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={optionsTagsLead}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollTagsLead;
