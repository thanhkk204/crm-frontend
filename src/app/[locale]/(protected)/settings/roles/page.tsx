'use client';
import type { IOptionSelect } from '@/types/fields';
import { SelectField } from '@/components/custom-fields/select-field';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { columnTableRoles } from '@/configs/columns/roles';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useAuth } from '@/contexts/auth-provider';
import { useGetRolesQuery } from '@/generated/graphql';
import { formatReplaceKey } from '@/utils/join-url';
import { IconPlus, IconUserPin } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import React, { useMemo } from 'react';

const RolesPage = () => {
  const router = useRouter();
  const { data, loading } = useGetRolesQuery();
  const { currentWorkspace } = useAuth();
  const options = useMemo(() => {
    return (data?.getRoles ?? [])?.map((role): IOptionSelect => {
      return {
        value: role?.id,
        label: role?.label ?? '',
        originValue: role,
      };
    });
  }, [data]);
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
        <div className="border p-4 rounded-md bg-[#fcfcfc] flex items-center gap-3">
          <div className="border-2 bg-white rounded-sm flex items-center justify-center h-7 w-7">
            <IconUserPin size={16} color="rgb(153, 153, 153)" />
          </div>
          <div className="flex flex-col">
            <h4 className="text-sm font-medium text-[#333333]">Default Role</h4>
            <span className="text-sm text-gray-400">Set a default role for this workspace</span>
          </div>

          <SelectField buttonProps={{ className: 'h-8' }} options={options} classWapper="ml-auto" selected={currentWorkspace?.defaultRole?.id} />
        </div>
      </HeadingForm>
    </>
  );
};

export default RolesPage;
