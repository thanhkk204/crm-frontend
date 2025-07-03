import type { RecordFilterValueDependencies } from '@/types/filter';
import { useAuth } from '@/contexts/auth-provider';

export const useFilterValueDependencies = (): {
  filterValueDependencies: RecordFilterValueDependencies;
} => {
  const { workspaceMember } = useAuth();

  return {
    filterValueDependencies: {
      currentWorkspaceMemberId: workspaceMember?.id,
    },
  };
};
