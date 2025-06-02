'use client';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { settingsWorkspaceMembersColumns } from '@/configs/columns/settings';
import { useAuth } from '@/contexts/auth-provider';
import { IconCopy, IconSearch, IconSend } from '@tabler/icons-react';

const WorkspaceMembers = () => {
  const { workspaceMembers } = useAuth();
  return (
    <>
      <HeadingForm title="Invite by link" description="Share this link to invite users to join your workspace">
        <InputField
          disabled
          classWapper="[&>*]:flex [&>*]:items-center [&>*]:gap-2"
          endContent={(
            <Button>
              <IconCopy />
              Copy link
            </Button>
          )}
          value="http://localhost:3001/invite/apple.dev-invite-hash"
        />
      </HeadingForm>

      <HeadingForm title="Manage Members" description="Manage the members of your space here">
        <InputField placeholder="Search a team member..." className="pl-8" startContent={<IconSearch size={18} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />} />
        <div className="mt-5">
          <ReactTableGridCustom hiddenSTT columns={settingsWorkspaceMembersColumns} data={workspaceMembers} total={workspaceMembers?.length} />
        </div>
      </HeadingForm>

      <HeadingForm title="Invite by email" description="Send an invite email to your team">
        <InputField
          disabled
          classWapper="[&>*]:flex [&>*]:items-center [&>*]:gap-2"
          endContent={(
            <Button>
              <IconSend />
              Invite
            </Button>
          )}
          placeholder="tim@apple.com, jony.ive@apple.dev"
        />
      </HeadingForm>
    </>
  );
};

export default WorkspaceMembers;
