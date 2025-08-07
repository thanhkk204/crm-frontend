'use client';

import type { ICurrentUser, ICurrentUserWorkspace, ICurrentWorkspace, IDeletedWorkspaceMember, IWorkspaceMember } from '@/types/graphql/users/current-user';
import type { PropsWithChildren } from 'react';
import { WorkspaceActivationStatus } from '@/generated/graphql';
import { createContext, use, useMemo } from 'react';

type AuthContextType = {
  user?: ICurrentUser | null;
  currentWorkspace?: ICurrentWorkspace;
  currentUserWorkspace?: ICurrentUserWorkspace;
  workspaceMember?: IWorkspaceMember;
  isWorkspaceActive?: boolean;
  workspaceMembers?: IWorkspaceMember[];
  deletedWorkspaceMembers?: IDeletedWorkspaceMember;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  user?: ICurrentUser;
} & PropsWithChildren;

export function AuthProvider({ children, user }: AuthProviderProps) {
  const values = useMemo((): AuthContextType => {
    return {
      user,
      currentWorkspace: user?.currentWorkspace,
      currentUserWorkspace: user?.currentUserWorkspace,
      workspaceMember: user?.workspaceMember,
      isWorkspaceActive: user?.currentWorkspace?.activationStatus === WorkspaceActivationStatus.ACTIVE,
      workspaceMembers: user?.workspaceMembers || [],
      deletedWorkspaceMembers: user?.deletedWorkspaceMembers || [],
    };
  }, [user]);

  return (
    <AuthContext
      value={values}
    >
      {children}
    </AuthContext>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = use(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
