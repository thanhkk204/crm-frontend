'use client';
import ChangeLanguage from '@/components/ui/change-language';
import HoverItem from '@/components/ui/hover-item';
import Logo from '@/components/ui/logo';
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
      className="sticky top-0 z-20 right-0 left-0 h-14 bg-white shadow-header"
    >
      <div className="w-full py-2 px-[26px] flex justify-between items-center h-full">
        <div className="flex items-center gap-2">
          <NavToggle />
          <Logo width={180} height={50} />
        </div>
        <div className="flex items-center justify-end gap-9 relative">
          <div className="flex items-center gap-3">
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
