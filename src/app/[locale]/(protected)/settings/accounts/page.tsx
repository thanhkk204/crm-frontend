import InputGroup from '@/components/custom-fields/text-field/input-group';
import ProviderBox from '@/components/settings/accounts/provider-box';
import SelectorAccountsBox from '@/components/settings/accounts/selector-accounts-box';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { IconCalendarEvent, IconMailCog } from '@tabler/icons-react';

const AccountsPage = () => {
  return (
    <>
      <HeadingForm title="Connected accounts" description="Manage your internet accounts.">
        <ProviderBox />
      </HeadingForm>

      <HeadingForm title="Blocklist" description="Exclude the following people and domains from my email sync. Internal conversations will not be imported">
        <InputGroup placeholder="eddy@gmail.com, @apple.com">
          <Button variant="outline">
            Add to blocklist
          </Button>
        </InputGroup>
      </HeadingForm>

      <HeadingForm title="Settings" description="Configure your emails and calendar settings." classNameContent="grid grid-cols-2 gap-4">
        <SelectorAccountsBox title="Emails" description="Set email visibility, manage your blocklist and more." icon={IconMailCog} />
        <SelectorAccountsBox title="Calendar" description="Configure and customize your calendar preferences." icon={IconCalendarEvent} />
      </HeadingForm>
    </>
  );
};

export default AccountsPage;
