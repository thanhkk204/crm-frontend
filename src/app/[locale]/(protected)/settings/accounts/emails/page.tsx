import SwitchField from '@/components/custom-fields/control-field/switch-field';
import SelectorDefaultBox from '@/components/settings/default/selector-default-box';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorListWrapper } from '@/components/ui/selector';
import { IconBriefcase, IconUserPin, IconUsers } from '@tabler/icons-react';

const Emails = () => {
  return (
    <>
      <HeadingForm title="Visibility" description="Define what will be visible to other users in your workspace">
        <SelectorListWrapper>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Everything" description="Subject, body and attachments will be shared with your team.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Subject and metadata" description="Subject and metadata will be shared with your team.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Metadata" description="Timestamp and participants will be shared with your team.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
        </SelectorListWrapper>
      </HeadingForm>

      <HeadingForm
        title="Contact auto-creation"
        description="Automatically create People records when receiving or sending emails"
        classNameContent="space-y-5"
      >
        <SelectorListWrapper>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Sent and Received" description="People I’ve sent emails to and received emails from.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Sent" description="People I’ve sent emails to">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="None" description="Don’t auto-create contacts.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
        </SelectorListWrapper>

        <SelectorListWrapper>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconBriefcase className="-rotate-[4deg]" size={16} color="rgb(153, 153, 153)" />} title="Exclude non-professional emails" description="Don’t create contacts from/to Gmail, Outlook emails">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUsers size={16} color="rgb(153, 153, 153)" />} title="Exclude group emails" description="Don’t sync emails from team@ support@ noreply@...">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
        </SelectorListWrapper>

      </HeadingForm>
    </>
  );
};

export default Emails;
