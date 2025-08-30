import type { IPayloadParamsProps } from '@/types/default';
import FormRenderDatabase from '@/components/settings/integrations/database/form-render-database';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import LinkLanguage from '@/components/ui/link-language';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { formatReplaceKey } from '@/utils/join-url';

const DatabaseNewPage = async ({
  params,
}: IPayloadParamsProps<object, { database: string }, false>) => {
  const { database } = await params;
  return (
    <HeadingForm
      title="Connect a new database"
      description="Provide the information to connect your database"
    >
      <FormRenderDatabase type={database} />

      <div className="flex items-center justify-end gap-2 mt-4">
        <Button variant="secondary" size="sm" asChild>
          <LinkLanguage
            href={formatReplaceKey(
              dynamicPaths?.settingsIntegrations,
              database,
            )}
          >
            Cancel
          </LinkLanguage>
        </Button>
        <Button size="sm">Save</Button>
      </div>
    </HeadingForm>
  );
};

export default DatabaseNewPage;
