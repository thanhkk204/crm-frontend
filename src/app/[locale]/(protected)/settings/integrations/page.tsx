'use client';
import IntegrationBox from '@/components/settings/integrations/integration-box';
import HeadingForm from '@/components/ui/heading-form';
import { useSettingsIntegrationCategories } from '@/hooks/integrations/use-settings-integration-categories';
import { cn } from '@/utils/cn';
import Link from 'next/link';

const IntegrationsPage = () => {
  const settingIntegrations = useSettingsIntegrationCategories();
  return (
    <>
      {settingIntegrations?.map((setting) => {
        return (
          <HeadingForm
            key={setting?.key}
            title={setting?.title}
            classNameContent="space-y-4"
            className={cn(
              setting?.hyperlink
              && '[&>:first-child]:flex-row [&>:first-child]:justify-between [&>:first-child]:gap-1',
            )}
            description={
              setting?.hyperlink && (
                <Link
                  className="flex items-center gap-1 text-333333"
                  href={setting?.hyperlink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {setting?.hyperlinkText}
                  <span>→</span>
                </Link>
              )
            }
          >
            {setting?.integrations?.map(integration => (
              <IntegrationBox {...integration} key={integration?.key} />
            ))}
          </HeadingForm>
        );
      })}
    </>
  );
};

export default IntegrationsPage;
