'use client';
import type { FC } from 'react';
import type { UserProps } from './user';
import { useLogout } from '@/services/client/auth/use-logout';
import { IconBell, IconCrown, IconHelp, IconMoon, IconSettings } from '@tabler/icons-react';
import { LogOut, User as UserIcon } from 'lucide-react';
import { FiShield } from 'react-icons/fi';
import BadgeUrgent from '../core-ui/badge-urgent';
import TitleWithDescription from '../design/title-with-description';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,

  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';
import User from './user';

type UserDropdownProps = {
  userProps: UserProps;
};

const UserDropdown: FC<UserDropdownProps> = ({ userProps }) => {
  const logout = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        style={{
          outline: 'none',
        }}
      >
        <div className="select-none">
          <User
            classWapper="[&>div]:max-w-[180px] max-530:[&>div]:hidden flex-shrink-0"
            {...userProps}
          />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[300px]">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="space-y-3 relative">
            <User
              classWapper="[&>div]:max-w-[180px] max-430:[&>div]:hidden flex-shrink-0"
              {...userProps}
            />

            <BadgeUrgent
              className="flex items-center gap-1 w-fit rounded-full absolute right-1.5 top-0"
              color="gray"
              variant="solid"
            >
              <IconCrown size={16} />
              Pro
            </BadgeUrgent>

            <div className="grid grid-cols-3 gap-2 p-3 bg-gray-50 rounded-lg mb-3">
              <div className="text-center">
                <div className="font-semibold text-blue-600">45</div>
                <div className="text-xs text-gray-600">Leads</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-green-600">12</div>
                <div className="text-xs text-gray-600">Deals</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-purple-600">89%</div>
                <div className="text-xs text-gray-600">Target</div>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuGroup className="max-h-[60vh] overflow-y-auto overflow-x-hidden">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-gray-400">Tài khoản</DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer">
                <UserIcon
                  className="flex-shrink-0 !size-5"
                  size={20}
                />
                <TitleWithDescription
                  title="Hồ sơ cá nhân"
                  classNameTitle="text-sm"
                  description="Xem và chỉnh sửa thông tin"
                />
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <IconSettings
                  className="flex-shrink-0 !size-5"
                  size={20}
                />
                <TitleWithDescription
                  title="Cài đặt"
                  classNameTitle="text-sm"
                  description="Tùy chỉnh ứng dụng"
                />
              </DropdownMenuItem>

              <DropdownMenuItem className="cursor-pointer">
                <FiShield
                  className="flex-shrink-0 !size-5"
                  size={20}
                />
                <TitleWithDescription
                  title="Bảo mật"
                  classNameTitle="text-sm"
                  description="Mật khẩu và xác thực"
                />
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-gray-400">Tùy chọn</DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer">
                <IconMoon
                  className="flex-shrink-0 !size-5"
                  size={20}
                />
                <TitleWithDescription
                  title="Chế độ tối"
                  classNameTitle="text-sm"
                  description="Bật/tắt giao diện tối"
                />
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <IconBell
                  className="flex-shrink-0 !size-5"
                  size={20}
                />
                <TitleWithDescription
                  title="Thông báo"
                  classNameTitle="text-sm"
                  description="Quản lý thông báo"
                />
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <IconHelp
                className="flex-shrink-0 !size-5"
                size={20}
              />
              <TitleWithDescription
                title="Trợ giúp & hỗ trợ"
                classNameTitle="text-sm"
                description="Tài liệu và liên hệ"
              />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={logout}
              className="cursor-pointer data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
            >
              <LogOut
                className="flex-shrink-0 !size-5 text-red-600"
                size={20}
              />
              <TitleWithDescription
                title="Đăng xuất"
                classNameTitle="text-sm"
                description="Thoát khỏi tài khoản"
                className="[&>div>h3]:text-red-500 [&>div>p]:text-red-400"
              />
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
