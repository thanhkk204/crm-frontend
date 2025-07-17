import type { GetCurrentUserQuery } from '@/generated/graphql';

export type ICurrentUser = GetCurrentUserQuery['currentUser'];

export type ICurrentWorkspace = ICurrentUser['currentWorkspace'];

export type ICurrentUserWorkspace = ICurrentUser['currentUserWorkspace'];

export type IWorkspaceMember = ICurrentUser['workspaceMember'];

export type IDeletedWorkspaceMember = ICurrentUser['deletedWorkspaceMembers'];
