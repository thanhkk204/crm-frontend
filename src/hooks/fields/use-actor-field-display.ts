'use client';
import type { WorkspaceMember } from '@/generated/graphql';
import type { IFieldDisplay } from '@/types/fields';
import type { FieldActorValue } from '@/utils/compute-optimistic-create-record-base-record-input';
import { useAuth } from '@/contexts/auth-provider';
import { joinFullName } from '@/utils/functions';
import { isDefined } from '@/utils/isDefined';
import { useMemo } from 'react';

export type ActorFieldDisplayValue = {
  fieldValue: FieldActorValue;
  name: string;
} & Pick<WorkspaceMember, 'avatarUrl'>;

export const useActorFieldDisplay = ({ fieldDefinition }: IFieldDisplay) => {
  const { workspaceMembers, deletedWorkspaceMembers } = useAuth();
  const fieldValue = fieldDefinition?.defaultValue as FieldActorValue;

  if (!isDefined(fieldDefinition)) {
    return undefined;
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const relatedWorkspaceMember = useMemo(() => {
    return [
      ...(workspaceMembers ?? []),
      ...(deletedWorkspaceMembers ?? []),
    ]?.find(member => member?.id === fieldValue?.workspaceMemberId);
  }, [workspaceMembers, deletedWorkspaceMembers, fieldValue]);

  if (!isDefined(relatedWorkspaceMember)) {
    return {
      fieldValue,
      name: fieldValue.name,
    };
  }

  const { name, avatarUrl } = relatedWorkspaceMember;
  return {
    fieldValue,
    name: joinFullName({ name }),
    avatarUrl,
  };
};
