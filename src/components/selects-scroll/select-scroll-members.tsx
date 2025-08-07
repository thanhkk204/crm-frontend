import type { SelectScrollBaseProps } from '@/types/default';
import { useAuth } from '@/contexts/auth-provider';
import { joinFullName } from '@/utils/functions';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollMembers = <T extends boolean,>({ name = 'assigneeId', placeholder = 'Chọn thành viên', label = 'Thành viên', ...props }: SelectScrollBaseProps<T>) => {
  const { workspaceMembers } = useAuth();

  const options = useMemo(() => {
    return (workspaceMembers ?? [])?.map((member) => {
      return {
        label: joinFullName(member),
        value: member?.id,
        originValue: member,
        avatarUrl: member?.avatarUrl ?? '',
      };
    });
  }, [workspaceMembers]);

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

export default SelectScrollMembers;
