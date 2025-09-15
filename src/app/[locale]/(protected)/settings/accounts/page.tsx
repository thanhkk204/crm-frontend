'use client';
import { IconCalendarEvent, IconMailCog } from '@tabler/icons-react';
import ProviderBox from '@/components/settings/accounts/provider-box';
import SelectorAccountsBox from '@/components/settings/accounts/selector-accounts-box';
import SettingsAccountsBlockListSection from '@/components/settings/accounts/settings-accounts-blocklist-section';
import HeadingForm from '@/components/ui/heading-form';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';
import { useProviderAccounts } from '@/services/client/accounts/use-provider-accounts';

const AccountsPage = () => {
  const { data } = useProviderAccounts();

  return (
    <>
      <HeadingForm
        title="Connected accounts"
        description="Manage your internet accounts."
      >
        {data?.connectedAccounts?.edges?.map((item) => {
          const current = item?.node;
          return (
            <ProviderBox
              calendarChannels={current?.calendarChannels}
              messageChannels={current?.messageChannels}
              key={current?.id}
              email={current?.handle}
              type={current?.provider}
            />
          );
        })}
      </HeadingForm>

      <SettingsAccountsBlockListSection />

      <HeadingForm
        title="Settings"
        description="Configure your emails and calendar settings."
        classNameContent="grid grid-cols-2 gap-4"
      >
        <LinkLanguage href={routerPath.settingsAccountEmails}>
          <SelectorAccountsBox
            title="Emails"
            description="Set email visibility, manage your blocklist and more."
            icon={IconMailCog}
          />
        </LinkLanguage>
        <LinkLanguage href={routerPath.settingsAccountCalendars}>
          <SelectorAccountsBox
            title="Calendar"
            description="Configure and customize your calendar preferences."
            icon={IconCalendarEvent}
          />
        </LinkLanguage>
      </HeadingForm>
    </>
  );
};

export default AccountsPage;
