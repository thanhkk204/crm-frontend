'use client';

import type { EmailPasswordResetLinkMutationVariables } from '@/generated/graphql';
import { useCallback } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/auth-provider';
import { useEmailPasswordResetLinkMutation } from '@/generated/graphql';

export const useEmailPasswordResetLink = () => {
  const { currentWorkspace, workspaceMember } = useAuth();
  const [
    emailPasswordResetLink,
    { loading: isLoadingEmailPassword, ...props },
  ] = useEmailPasswordResetLinkMutation();

  const handleEmailPasswordResetLink = useCallback(
    async (object?: EmailPasswordResetLinkMutationVariables) => {
      if (isLoadingEmailPassword) {
        return;
      }
      return await emailPasswordResetLink({
        variables: {
          email: workspaceMember?.userEmail ?? '',
          workspaceId: currentWorkspace?.id,
          ...(object ?? {}),
        },
        onCompleted: () => {
          toast.success('Liên kết đặt lại mật khẩu đã được gửi đến email');
        },
      });
    },
    [
      emailPasswordResetLink,
      currentWorkspace?.id,
      workspaceMember?.userEmail,
      isLoadingEmailPassword,
    ],
  );

  return {
    loading: isLoadingEmailPassword,
    handleEmailPasswordResetLink,
    ...props,
  };
};
