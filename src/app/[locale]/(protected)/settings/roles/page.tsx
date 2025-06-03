'use client';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import SelectScrollRoles from '@/components/selects-scroll/select-scroll-roles';
import SelectorDefaultBox from '@/components/settings/default/selector-default-box';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { columnTableRoles } from '@/configs/columns/roles';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useAuth } from '@/contexts/auth-provider';
import { useGetRolesQuery } from '@/generated/graphql';
import { formatReplaceKey } from '@/utils/join-url';
import { IconPlus, IconUserPin } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import React from 'react';

const RolesPage = () => {
  const router = useRouter();
  const { data, loading } = useGetRolesQuery();
  const { currentWorkspace } = useAuth();
  return (
    <>
      <HeadingForm title="All roles" description="Assign roles to specify each member's access permissions">
        <ReactTableGridCustom
          onCellClick={({ row: { id } }) => {
            router.push(formatReplaceKey(dynamicPaths.roles, id));
          }}
          hiddenPagination
          hiddenSTT
          fetching={loading}
          columns={columnTableRoles}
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

      <HeadingForm title="Options" description="Adjust the role-related settings">
        <SelectorDefaultBox icon={<IconUserPin size={16} className="text-slate-gray" />} title="Default Role" description="Set a default role for this workspace">
          <SelectScrollRoles buttonProps={{ className: 'h-8' }} selected={currentWorkspace?.defaultRole?.id} />
        </SelectorDefaultBox>
      </HeadingForm>
    </>
  );
};

export default RolesPage;
