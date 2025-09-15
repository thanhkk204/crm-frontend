'use client';
import { IconCopy, IconSend } from '@tabler/icons-react';
import { useFormik } from 'formik';
import { useCallback, useMemo } from 'react';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import InputGroup from '@/components/custom-fields/text-field/input-group';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import {
  columnTableInviteByEmail,
  columnTableWorkspaceMembers,
} from '@/configs/columns/workspace-members';
import { useAuth } from '@/contexts/auth-provider';
import {
  useDeleteWorkspaceInvitationMutation,
  useGetWorkspaceInvitationsQuery,
  useResendWorkspaceInvitationMutation,
  useSendInvitationsMutation,
} from '@/generated/graphql';

const WorkspaceMembers = () => {
  const { workspaceMembers } = useAuth();
  const {
    data: dataWorkspaceInvitations,
    loading,
    refetch,
  } = useGetWorkspaceInvitationsQuery();
  const arrWorkspaceInvitations
    = dataWorkspaceInvitations?.findWorkspaceInvitations;
  const [resendWorkspaceInvitation, { loading: loadingResendWorkspace }]
    = useResendWorkspaceInvitationMutation();
  const [sendInvitations, { loading: loadingSendInvition }]
    = useSendInvitationsMutation();
  const [deleteWorkspaceInvitation, { loading: loadingDeleteWorkspace }]
    = useDeleteWorkspaceInvitationMutation();

  const formikInviteEmail = useFormik({
    initialValues: {
      email: '',
    },
    onSubmit: (value, { resetForm }) => {
      sendInvitations({
        variables: {
          emails: value?.email,
        },
        onCompleted: () => {
          refetch();
          resetForm();
        },
      });
    },
  });

  const handleResendWorkspaceInvitation = useCallback(
    (id: string) => {
      if (loadingResendWorkspace) {
        return;
      }
      resendWorkspaceInvitation({
        variables: {
          appTokenId: id,
        },
        onCompleted: () => {
          formikInviteEmail.resetForm();
        },
      });
    },
    [resendWorkspaceInvitation, loadingResendWorkspace, formikInviteEmail],
  );

  const handleDeleteWorkspaceInvitation = useCallback(
    (id: string) => {
      if (loadingDeleteWorkspace) {
        return;
      }
      deleteWorkspaceInvitation({
        variables: {
          appTokenId: id,
        },
        onCompleted: () => {
          refetch();
        },
      });
    },
    [deleteWorkspaceInvitation, loadingDeleteWorkspace, refetch],
  );

  const newColumnTableInviteByEmail = useMemo(
    () =>
      columnTableInviteByEmail({
        handleResendWorkspaceInvitation,
        loadingSendInvition,
        handleDeleteWorkspaceInvitation,
        loadingDeleteWorkspace,
      }),
    [
      handleResendWorkspaceInvitation,
      loadingSendInvition,
      handleDeleteWorkspaceInvitation,
      loadingDeleteWorkspace,
    ],
  );

  const newSettingsWorkspaceMembersColumns = useMemo(() => {
    return columnTableWorkspaceMembers();
  }, []);

  return (
    <>
      <HeadingForm
        title="Invite by link"
        description="Share this link to invite users to join your workspace"
      >
        <InputGroup
          disabled
          value="http://localhost:3001/invite/apple.dev-invite-hash"
        >
          <Button>
            <IconCopy />
            Copy link
          </Button>
        </InputGroup>
      </HeadingForm>

      <HeadingForm
        title="Manage Members"
        description="Manage the members of your space here"
      >
        <InputFilter placeholder="Search a team member..." />
        <div className="mt-5">
          <ReactTableGridCustom
            hiddenSTT
            hiddenPagination
            columns={newSettingsWorkspaceMembersColumns}
            data={workspaceMembers}
            total={workspaceMembers?.length}
          />
        </div>
      </HeadingForm>

      <HeadingForm
        title="Invite by email"
        description="Send an invite email to your team"
        classNameContent="space-y-5"
      >
        <form onSubmit={formikInviteEmail.handleSubmit}>
          <InputGroup
            formik={formikInviteEmail}
            name="email"
            placeholder="tim@apple.com, jony.ive@apple.dev"
          >
            <Button type="submit" disabled={loadingSendInvition}>
              <IconSend />
              Invite
            </Button>
          </InputGroup>
        </form>

        {(arrWorkspaceInvitations?.length ?? 0) > 0 && (
          <ReactTableGridCustom
            hiddenPagination
            hiddenSTT
            fetching={loading}
            columns={newColumnTableInviteByEmail}
            data={arrWorkspaceInvitations}
            total={arrWorkspaceInvitations?.length}
          />
        )}
      </HeadingForm>
    </>
  );
};

export default WorkspaceMembers;
