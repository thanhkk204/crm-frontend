import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { SelectField } from '../custom-fields/select-field';

const options: IOptionSelect[] = [
  {
    label: 'Hà Nội',
    value: 'HA_NOI',
  },

  {
    label: 'TP. Hồ Chí Minh',
    value: 'TP_HCM',
  },

  {
    label: 'Đà Nẵng',
    value: 'DA_NANG',
  },

  {
    label: 'Cần Thơ',
    value: 'CAN_THO',
  },

  {
    label: 'Hải Phòng',
    value: 'HAI_PHONG',
  },
];

const SelectScrollCity = <T extends boolean>({ name, label, placeholder, ...props }: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      options={options}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollCity;
