import type { SelectScrollBaseProps } from '@/types/default';
import { useEmployeesList } from '@/hooks/employees/use-employees-list';
import { joinFullName } from '@/utils/functions';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollEmployee = <T extends boolean>({
  name = 'assigneeId',
  placeholder = 'Chọn thành viên',
  label = 'Thành viên',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { employees } = useEmployeesList();

  const options = useMemo(() => {
    return (employees ?? [])?.map((employee) => {
      return {
        label: joinFullName({
          name: {
            firstName: employee?.firstName ?? '',
            lastName: employee?.lastName ?? '',
          },
        }),
        value: employee?.id,
        originValue: employee,
        avatarUrl: (employee as any)?.avatarUrl ?? '',
      };
    });
  }, [employees]);

  return (
    <SelectField
      name={name}
      options={options}
      placeholder={placeholder}
      label={label}
      renderItem={RenderWithAvatar}
      renderValue={RenderWithAvatar as any}
      {...props}
    />
  );
};

export default SelectScrollEmployee;
