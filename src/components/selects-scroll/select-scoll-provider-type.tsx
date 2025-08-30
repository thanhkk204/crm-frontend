import type { SelectScrollBaseProps } from '@/types/default';
import { optionsProviderType } from '@/configs/options/chatbot';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollProviderType = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={optionsProviderType}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollProviderType;
