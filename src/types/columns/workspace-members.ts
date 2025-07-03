import type { IConfigTableDefault, IHandleFunc } from './default';

export type SettingsWorkspaceMembersColumns<T> = {} & IConfigTableDefault<T>;

export type ColumnTableInviteByEmail = {
  loadingSendInvition?: boolean;
  loadingDeleteWorkspace?: boolean;
  handleResendWorkspaceInvitation?: IHandleFunc;
  handleDeleteWorkspaceInvitation?: IHandleFunc;
};
