import type { SelectScrollBaseProps } from '@/types/default';
import { use_GetAllDepartmentQuery } from '@/generated/graphql';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollDepartment = <T extends boolean>({
  name = 'assigneeId',
  placeholder = 'Chọn thành viên',
  label = 'Thành viên',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data: workspaceMembersData } = use_GetAllDepartmentQuery();

  const options = useMemo(() => {
    return (workspaceMembersData?._getAllDepartment ?? [])?.map(
      (department) => {
        return {
          label: department?.name,
          value: department?.id,
          originValue: department,
        };
      },
    );
  }, [workspaceMembersData]);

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

export default SelectScrollDepartment;
