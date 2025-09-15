'use client';
import type { IPayloadDatabase } from '@/types/settings/Integration/payload-database-parmas';
import { IconSync } from '@/components/icons';
import HeadingForm from '@/components/ui/heading-form';
import HoverItem from '@/components/ui/hover-item';
import ImageCustom from '@/components/ui/image-custom';
import LinkLanguage from '@/components/ui/link-language';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { imagePath } from '@/configs/image-path';
import { useSettingsIntegrationCategories } from '@/hooks/integrations/use-settings-integration-categories';
import { formatReplaceKey } from '@/utils/join-url';
import { IconPlus } from '@tabler/icons-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const DatabasePage = () => {
  const { database } = useParams<IPayloadDatabase>();
  const [integrationCategoryAll] = useSettingsIntegrationCategories();
  const integrationCategory = integrationCategoryAll?.integrations?.find(
    item => item.key === database,
  );
  const image = Array.isArray(integrationCategory?.images)
    ? integrationCategory?.images[0]
    : integrationCategory?.images;

  return (
    <div className="space-y-5">
      <HeadingForm
        title={integrationCategory?.title}
        classNameHeading="text-xl"
      >
        <div
          className="bg-luminous-white p-4 flex items-center justify-center flex-col h-[112px] gap-2"
          style={{
            backgroundImage: `url('http://localhost:3001/src/modules/settings/integrations/assets/preview-background.svg')`,
          }}
        >
          <div className="flex items-center justify-center gap-3">
            <ImageCustom
              isLocal
              src={image}
              alt={integrationCategory?.title ?? 'image'}
              width={60}
              height={60}
              className="size-[60px]"
            />
            <IconSync className="w-[124px]" height={24} />
            <Image
              src={imagePath.twenty}
              alt="air"
              width={64}
              height={64}
              className="p-2"
            />
          </div>
          <p className="text-sm text-999999 font-medium">
            Import your tables as remote objects
          </p>
        </div>
      </HeadingForm>

      <HeadingForm
        title={`${integrationCategory?.title} database`}
        description={`Connect or access your ${integrationCategory?.title} data`}
      >
        <div className="border p-1 rounded">
          <LinkLanguage
            href={formatReplaceKey(
              dynamicPaths?.settingsIntegrationsNew,
              database,
            )}
          >
            <HoverItem className="rounded flex items-center gap-2">
              <IconPlus size={16} />
              <span className="text-sm text-666666">Add accounts</span>
            </HoverItem>
          </LinkLanguage>
        </div>
      </HeadingForm>
    </div>
  );
};

export default DatabasePage;
