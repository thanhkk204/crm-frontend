'use client';
import { IconPlus, IconUserPin } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import SelectScrollRoles from '@/components/selects-scroll/select-scroll-roles';
import SelectorDefaultBox from '@/components/settings/default/selector-default-box';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { columnTableRoles } from '@/configs/columns/roles';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useAuth } from '@/contexts/auth-provider';
import {
  useGetRolesQuery,
  useUpdateWorkspaceMutation,
} from '@/generated/graphql';
import { formatReplaceKey } from '@/utils/join-url';

const RolesPage = () => {
  const router = useRouter();
  const { data, loading } = useGetRolesQuery();
  const { currentWorkspace } = useAuth();
  const [_, setIsUpdate] = useState(false);
  const [updateWorkspace, { loading: isLoadingWorkspace }]
    = useUpdateWorkspaceMutation();

  const handleUpdateWorkspace = useCallback(
    (name: string, value: string) => {
      if (!isLoadingWorkspace) {
        updateWorkspace({ variables: { input: { [name]: value } } });
        router.refresh();
        setIsUpdate(prev => !prev);
      }
    },
    [isLoadingWorkspace, updateWorkspace, router, setIsUpdate],
  );

  return (
    <>
      <HeadingForm
        title="All roles"
        description="Assign roles to specify each member's access permissions"
      >
        <ReactTableGridCustom
          onCellClick={({ row: { id } }) => {
            router.push(formatReplaceKey(dynamicPaths.roles, id));
          }}
          hiddenPagination
          hiddenSTT
          fetching={loading}
          columns={columnTableRoles as any}
          data={data?.getRoles}
          total={data?.getRoles?.length}
        />
        <div className="flex justify-end items-center mt-3">
          <Button variant="outline" size="sm">
            <IconPlus size={20} />
            Create Role
          </Button>
        </div>
      </HeadingForm>

      <HeadingForm
        title="Options"
        description="Adjust the role-related settings"
      >
        <SelectorDefaultBox
          icon={<IconUserPin size={16} className="text-slate-gray" />}
          title="Default Role"
          description="Set a default role for this workspace"
        >
          <SelectScrollRoles
            buttonProps={{ className: 'h-8' }}
            selected={currentWorkspace?.defaultRole?.id}
            onChangeSelected={(selected) => {
              if (selected) {
                handleUpdateWorkspace('defaultRoleId', selected as string);
              }
            }}
          />
        </SelectorDefaultBox>
      </HeadingForm>
    </>
  );
};

export default RolesPage;
