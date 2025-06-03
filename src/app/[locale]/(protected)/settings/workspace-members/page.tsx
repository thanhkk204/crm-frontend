'use client';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import InputGroup from '@/components/custom-fields/text-field/input-group';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { settingsWorkspaceMembersColumns } from '@/configs/columns/settings';
import { useAuth } from '@/contexts/auth-provider';
import { IconCopy, IconSend } from '@tabler/icons-react';

const WorkspaceMembers = () => {
  const { workspaceMembers } = useAuth();
  return (
    <>
      <HeadingForm title="Invite by link" description="Share this link to invite users to join your workspace">
        <InputGroup disabled value="http://localhost:3001/invite/apple.dev-invite-hash">
          <Button>
            <IconCopy />
            Copy link
          </Button>
        </InputGroup>
      </HeadingForm>

      <HeadingForm title="Manage Members" description="Manage the members of your space here">
        <InputFilter placeholder="Search a team member..." />
        <div className="mt-5">
          <ReactTableGridCustom hiddenSTT hiddenPagination columns={settingsWorkspaceMembersColumns} data={workspaceMembers} total={workspaceMembers?.length} />
        </div>
      </HeadingForm>

      <HeadingForm title="Invite by email" description="Send an invite email to your team">
        <InputGroup placeholder="tim@apple.com, jony.ive@apple.dev">
          <Button>
            <IconSend />
            Invite
          </Button>
        </InputGroup>
      </HeadingForm>
    </>
  );
};

export default WorkspaceMembers;
