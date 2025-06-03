import SwitchField from '@/components/custom-fields/control-field/switch-field';
import SelectorDefaultBox from '@/components/settings/default/selector-default-box';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorListWrapper } from '@/components/ui/selector';
import { IconUserPin } from '@tabler/icons-react';

const Calendars = () => {
  return (
    <>
      <HeadingForm title="Visibility" description="Define what will be visible to other users in your workspace">
        <SelectorListWrapper>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Everything" description="The whole event details will be shared with your team.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
          <SelectorDefaultBox selectorWrapperProps={{ className: 'border-0 rounded-none' }} icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Subject and metadata" description="Only date & participants will be shared with your team.">
            <SwitchField classWapper="ml-auto" />
          </SelectorDefaultBox>
        </SelectorListWrapper>
      </HeadingForm>

      <HeadingForm
        title="Contact auto-creation"
        description="Automatically create People records when receiving or sending emails"
        classNameContent="space-y-5"
      >
        <SelectorDefaultBox icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />} title="Auto-creation" description="Automatically create contacts for people.">
          <SwitchField classWapper="ml-auto" />
        </SelectorDefaultBox>
      </HeadingForm>
    </>
  );
};

export default Calendars;
