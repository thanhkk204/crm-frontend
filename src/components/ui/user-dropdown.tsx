'use client';
import type { FC } from 'react';
import type { UserProps } from './user';
import { useAuth } from '@/providers/auth-provider';
import { LogOut, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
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
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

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
      <DropdownMenuContent align="end" className="min-w-[200px]">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <User
              classWapper="[&>div]:max-w-[180px] max-430:[&>div]:hidden flex-shrink-0"
              {...userProps}
            />
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="cursor-pointer" asChild>
            <Link href="">
              <UserIcon />
              <span>Thông tin tài khoản</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
            onClick={handleLogout}
          >
            <LogOut />
            <span>Đăng xuất</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
