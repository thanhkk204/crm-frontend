import type { WorkspaceMember } from '@/generated/graphql';
import type { IFieldDisplay } from '@/types/fields';
import type { FieldActorValue } from '@/utils/compute-optimistic-create-record-base-record-input';
import { useAuth } from '@/contexts/auth-provider';

export type ActorFieldDisplayValue = {
  fieldValue: FieldActorValue;
  name: string;
} & Pick<WorkspaceMember, 'avatarUrl'>;

export const useActorFieldDisplay = ({ fieldDefinition }: IFieldDisplay) => {
  const { currentUserWorkspace, user } = useAuth();
  console.warn('🚀 ~ useActorFieldDisplay ~ currentUserWorkspace:', currentUserWorkspace);
  console.warn('🚀 ~ useActorFieldDisplay ~ user:', user);

  // const { currentWorkspaceDeletedMembers, currentWorkspaceMembers } =
  //   useContext(AuthContext);

  const fieldName = fieldDefinition?.metadata?.fieldName;
  console.warn('🚀 ~ useActorFieldDisplay ~ fieldName:', fieldName);

  // const fieldValue = useRecordFieldValue<FieldActorValue | undefined>(
  //   recordId,
  //   fieldName,
  // );
  // console.log('🚀 ~ fieldValue:', fieldValue);
  // if (!isDefined(fieldValue)) {
  //   return undefined;
  // }

  // const relatedWorkspaceMember = [
  //   ...currentWorkspaceDeletedMembers,
  //   ...currentWorkspaceMembers,
  // ].find(
  //   (workspaceMember) => workspaceMember.id === fieldValue.workspaceMemberId,
  // );
  // if (!isDefined(relatedWorkspaceMember)) {
  //   return {
  //     fieldValue,
  //     name: fieldValue.name,
  //   };
  // }

  // const { name, avatarUrl } = relatedWorkspaceMember;
  return {
    fieldValue: {},
  };
};
