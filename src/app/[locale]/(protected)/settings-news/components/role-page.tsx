import {
  IconDeviceDesktopAnalytics,
  IconDotsVertical,
  IconFocus,
  IconPlus,
  IconUserCog,
  IconUsers,
} from '@tabler/icons-react';
import TextDescription from '@/components/design/text-description';
import TitleWithDescription from '@/components/design/title-with-description';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import HoverItem from '@/components/ui/hover-item';
import { columnsRolePermission } from '@/configs/columns/settings';

export type RolePermissionRow = {
  role: string;
  leads: 'team' | 'all' | 'none' | 'own';
  deals: 'team' | 'all' | 'none' | 'own';
  customers: 'team' | 'all' | 'none' | 'own';
  reports: 'team' | 'all' | 'none' | 'own';
  export: boolean;
};

// eslint-disable-next-line react-refresh/only-export-components
export const fakeRolePermissionRows: RolePermissionRow[] = [
  {
    role: 'Trưởng nhóm Sales',
    leads: 'team',
    deals: 'team',
    customers: 'team',
    reports: 'team',
    export: true,
  },
  {
    role: 'Nhân viên Marketing',
    leads: 'all',
    deals: 'none',
    customers: 'own',
    reports: 'own',
    export: true,
  },
];

const RolePage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Vai trò tùy chỉnh"
        description="Tạo và quản lý vai trò với quyền hạn tùy chỉnh"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Tạo vai trò mới
          </Button>
        </div>
      </TitleWithDescription>

      <div className="grid grid-cols-3 gap-6">
        {Array.from({ length: 2 })
          .fill('')
          ?.map((_, index) => {
            const key = `${index}`;
            return (
              <Card key={key} className="p-6 space-y-6 relative">
                <TitleWithDescription
                  title="Trưởng nhóm sales"
                  description="Quản lý nhóm sales với quyền hạn mở rộng"
                  classNameTitle="text-base"
                />

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Quyền hạn:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center space-x-1">
                      <IconUsers size={20} />
                      <span>Leads: team</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <IconFocus size={20} />
                      <span>Deals: team</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <IconUserCog size={20} />
                      <span>Khách hàng: team</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <IconDeviceDesktopAnalytics size={20} />
                      <span>Báo cáo: team</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <IconUsers size={20} />
                    <span className="text-sm text-gray-600">3 người dùng</span>
                  </div>
                  <TextDescription>
                    Cập nhật: 07:00:00 10/6/2025
                  </TextDescription>
                </div>

                <HoverItem className="absolute right-4 top-4">
                  <IconDotsVertical size={20} />
                </HoverItem>
              </Card>
            );
          })}
      </div>

      <Card className="p-6 space-y-6">
        <TitleWithDescription
          title="Ma trận phân quyền"
          description="Tổng quan quyền hạn của các vai trò"
          classNameTitle="text-base"
        />

        <ReactTableGridCustom
          data={fakeRolePermissionRows}
          columns={columnsRolePermission}
          total={fakeRolePermissionRows.length}
          hiddenPagination
        />
      </Card>
    </div>
  );
};

export default RolePage;
