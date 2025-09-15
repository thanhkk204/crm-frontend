'use client';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import HeadingForm from '@/components/ui/heading-form';
import {
  columnTablePermissions,
  columnTablePermissionsSettings,
  columnTableRolesAssignment,
} from '@/configs/columns/roles';
import { useGetRolesQuery } from '@/generated/graphql';
import {
  IconLockOpen,
  IconPlus,
  IconSettings,
  IconUserPin,
  IconUserPlus,
} from '@tabler/icons-react';
import { use, useMemo, useState } from 'react';

const permissions = [
  {
    title: 'See Records on All Objects',
    icon: 'IconEye',
  },
  {
    title: 'Edit Records on All Objects',
    icon: 'IconPencil',
  },
  {
    title: 'Delete Records on All Objects',
    icon: 'IconTrash',
  },
  {
    title: 'Destroy Records on All Objects',
    icon: 'IconTrashX',
  },
];

const permissionsSetting = [
  {
    title: 'API Keys & Webhooks',
    description: 'Manage API keys and webhooks for the workspace',
    icon: 'IconCode',
  },
  {
    title: 'Workspace',
    description: 'Set global workspace preferences',
    icon: 'IconSettings',
  },
  {
    title: 'Users',
    description: 'Add or remove users',
    icon: 'IconUsers',
  },
  {
    title: 'Roles',
    description: 'Define user roles and access levels',
    icon: 'IconLockOpen',
  },
  {
    title: 'Data Model',
    description: 'Edit CRM data structure and fields',
    icon: 'IconHierarchy',
  },

  {
    title: 'Security',
    description: 'Manage security policies',
    icon: 'IconKey',
  },
];

const RoleOnePage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const { data } = useGetRolesQuery();
  const currentRole = useMemo(
    () => data?.getRoles?.find(role => role.id === id),
    [data, id],
  );
  const [selectedRows, setSelectedRows] = useState<ReadonlySet<string>>(
    () => new Set<string>(),
  );

  return (
    <div className="space-y-5">
      <h3 className="font-medium text-sm">{currentRole?.label}</h3>

      <Tabs defaultValue="assignment" className="space-y-8">
        <TabsList>
          <TabsTrigger
            value="assignment"
            className="flex items-center gap-[6px]"
          >
            <IconUserPlus size={18} />
            Assignment
          </TabsTrigger>
          <TabsTrigger
            value="permissions"
            className="flex items-center gap-[6px]"
          >
            <IconLockOpen size={18} />
            Permissions
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-[6px]">
            <IconSettings size={18} />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="assignment">
          <HeadingForm
            title="Assigned members"
            description="This role is assigned to these workspace members."
            classNameContent="space-y-5"
          >
            <InputFilter placeholder="Search a team member..." />

            <ReactTableGridCustom
              hiddenSTT
              hiddenPagination
              columns={columnTableRolesAssignment as any}
              data={currentRole?.workspaceMembers ?? []}
              total={currentRole?.workspaceMembers?.length}
            />

            <div className="flex justify-end items-center mt-3">
              <Button variant="outline" size="sm" disabled>
                <IconPlus size={20} />
                Assign to member
              </Button>
            </div>
          </HeadingForm>
        </TabsContent>
        <TabsContent value="permissions" className="space-y-5">
          <HeadingForm
            title="Objects"
            description="Ability to interact with each object"
            classNameContent="space-y-5"
          >
            <ReactTableGridCustom
              rowKeyGetter="icon"
              selectedRows={selectedRows}
              onSelectedRowsChange={setSelectedRows}
              hiddenSTT
              hiddenPagination
              columns={columnTablePermissions}
              data={permissions}
              total={permissions?.length}
            />
          </HeadingForm>

          <HeadingForm
            title="Settings"
            description="Settings permissions"
            classNameContent="space-y-5"
          >
            <ReactTableGridCustom
              rowKeyGetter="icon"
              hiddenSTT
              hiddenPagination
              columns={columnTablePermissionsSettings}
              data={permissionsSetting}
              total={permissions?.length}
            />
          </HeadingForm>
        </TabsContent>
        <TabsContent value="settings">
          <div className="w-full flex flex-col gap-3">
            <div className="flex items-center gap-3 w-full">
              <div className="border bg-white rounded-sm flex items-center justify-center h-8 w-8">
                <IconUserPin size={16} color="rgb(153, 153, 153)" />
              </div>
              <InputField
                className="h-8"
                classWapper="flex-1"
                placeholder={currentRole?.label}
                disabled
              />
            </div>
            <TextAreaField
              rows={3}
              placeholder={currentRole?.description ?? ''}
              disabled
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RoleOnePage;
