import type { SelectScrollBaseProps } from '@/types/default';
import { useFindManyWorkspaceMembersQuery } from '@/generated/graphql';
import { joinFullName } from '@/utils/functions';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollMembers = <T extends boolean>({
  name = 'assigneeId',
  placeholder = 'Chọn thành viên',
  label = 'Thành viên',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data: workspaceMembersData } = useFindManyWorkspaceMembersQuery();

  const options = useMemo(() => {
    return (workspaceMembersData?.workspaceMembers?.edges ?? [])?.map(
      ({ node: member }) => {
        return {
          label: joinFullName(member),
          value: member?.id,
          originValue: member,
          avatarUrl: (member as any)?.avatarUrl ?? '',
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

export default SelectScrollMembers;
