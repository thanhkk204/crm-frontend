'use client';
import type { IconProps } from '@tabler/icons-react';
import type { FunctionComponent } from 'react';
import InputGroup from '@/components/custom-fields/text-field/input-group';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import BadgeStatus from '@/components/ui/badge-status';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorListWrapper, SelectorWrapper } from '@/components/ui/selector';
import { adminPanelColumns } from '@/configs/columns/settings';
import { AdminPanelHealthServiceStatus, HealthIndicatorId, useGetConfigVariablesGroupedQuery, useGetSystemHealthStatusQuery, useGetVersionInfoQuery } from '@/generated/graphql';
import { IconAppWindow, IconChevronRight, IconCircleDot, IconDatabase, IconSearch, IconServer2, IconStatusChange, IconTool, IconUserCircle } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

const HealthStatusIcons: { [k in HealthIndicatorId]: FunctionComponent<IconProps> } = {
  [HealthIndicatorId.database]: IconDatabase,
  [HealthIndicatorId.redis]: IconServer2,
  [HealthIndicatorId.worker]: IconTool,
  [HealthIndicatorId.connectedAccount]: IconUserCircle,
  [HealthIndicatorId.app]: IconAppWindow,
};

const AdminPanel = () => {
  const [tab, setTab] = useState<string>('general');
  const { data: dataVersion } = useGetVersionInfoQuery({ skip: !(tab === 'general') }); // This query is not used in the component, but it can be used to fetch version info if needed.
  const { data: dataConfigVariables, loading } = useGetConfigVariablesGroupedQuery({ skip: !(tab === 'env') });
  const newColumnsAdminPanel = useMemo(() => adminPanelColumns(), []);
  const { data } = useGetSystemHealthStatusQuery({ skip: !(tab === 'health') });
  return (

    <div>
      <Tabs defaultValue="general" className="w-full space-y-8" value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="env">Env Variables</TabsTrigger>
          <TabsTrigger value="health">Health Status</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-5">
          <HeadingForm
            title="About"
            description="Version of the application"
          >
            <SelectorWrapper className="flex-col items-start gap-1">
              <div className="flex items-center gap-4">
                <div className="text-medium-gray flex items-center gap-2 text-sm">
                  <IconCircleDot size={16} />
                  <span>Current version</span>
                </div>
                <div>
                  <span className="text-sm text-deep-smoke-gray">{dataVersion?.versionInfo?.currentVersion || 'Unknown'}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-medium-gray flex items-center gap-2 text-sm">
                  <IconStatusChange size={16} />
                  <span>Latest version</span>
                </div>
                <div>
                  <span className="text-sm text-deep-smoke-gray">{dataVersion?.versionInfo?.latestVersion}</span>
                </div>
              </div>
            </SelectorWrapper>
          </HeadingForm>

          <HeadingForm
            title="Feature Flags & Impersonation"
            description="Look up users and manage their workspace feature flags or impersonate them."
          >
            <InputGroup placeholder="Enter user ID or email address">
              <Button>
                <IconSearch size={16} />
                Search
              </Button>
            </InputGroup>
          </HeadingForm>
        </TabsContent>

        <TabsContent value="env" className="space-y-5">
          <HeadingForm description="These are only the server values. Ensure your worker environment has the same variables and values, this is required for asynchronous tasks like email sync." />

          {dataConfigVariables?.getConfigVariablesGrouped?.groups?.map((group) => {
            return (
              <HeadingForm key={group?.name} title={group?.name} description={group?.description}>
                <ReactTableGridCustom hiddenSTT fetching={loading} columns={newColumnsAdminPanel} data={group?.variables ?? []} total={group?.variables?.length} hiddenPagination />
              </HeadingForm>
            );
          })}
        </TabsContent>

        <TabsContent value="health" className="space-y-5">
          <HeadingForm title="Health Status" description="How your system is doing">
            <SelectorListWrapper>
              {data?.getSystemHealthStatus?.services?.map((service) => {
                const Icon = HealthStatusIcons[service?.id as HealthIndicatorId];
                return (
                  <SelectorWrapper key={service?.id} className="p-2 pl-3 hover:bg-faded-black transition-colors duration-300 hover:cursor-pointer">
                    <div className="flex items-center gap-2 flex-1">
                      {Icon && <Icon size={16} className="flex-shrink-0" />}
                      <span className="flex-1">{service?.label}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <BadgeStatus color={AdminPanelHealthServiceStatus.OPERATIONAL ? 'green' : 'red'} className="lowercase">{service?.status}</BadgeStatus>
                      <IconChevronRight size={15} className="text-slate-gray" />
                    </div>
                  </SelectorWrapper>
                );
              })}
            </SelectorListWrapper>
          </HeadingForm>
        </TabsContent>
      </Tabs>
    </div>

  );
};

export default AdminPanel;
