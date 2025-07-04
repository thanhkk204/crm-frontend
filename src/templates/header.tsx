'use client';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { Button } from '@/components/shadcn-ui/button';
import ChangeLanguage from '@/components/ui/change-language';
import HoverItem from '@/components/ui/hover-item';
import NavToggle from '@/components/ui/nav-toggle';
import UserDropdown from '@/components/ui/user-dropdown';
import { useAuth } from '@/contexts/auth-provider';
import { joinFullName, joinImageApi } from '@/utils/functions';
import { HiOutlineBell } from 'react-icons/hi';

const Header = () => {
  const { workspaceMember } = useAuth();
  const name = joinFullName(workspaceMember) ?? '';
  const avatar = joinImageApi(workspaceMember?.avatarUrl ?? '');
  return (
    <header
      className="sticky w-full top-0 z-20 right-0 left-0 h-[60px] bg-white shadow-header border-b border-gray-200"
    >
      <div className="w-full py-2 px-[26px] flex justify-between items-center h-full">
        <div className="flex items-center gap-2 w-2/6">
          <NavToggle />
          <InputFilter placeholder="Tìm kiếm leads, đơn hàng, khách hàng..." classWapper="flex-1" />
        </div>
        <div className="flex items-center justify-end gap-9 relative">
          <div className="flex items-center gap-3">
            <Button
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 hover:from-blue-700 transition-all duration-300"
              size="sm"
            >
              ✨ Tạo mới
            </Button>
            <ChangeLanguage />
            <HoverItem className="size-9 flex items-center justify-center">
              <HiOutlineBell size={25} className="flex-shrink-0" />
            </HoverItem>
            <UserDropdown userProps={{ name, src: avatar }} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
