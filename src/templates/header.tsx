import ChangeLanguage from '@/components/ui/change-language';
import Logo from '@/components/ui/logo';
import UserDropdown from '@/components/ui/user-dropdown';

const Header = () => {
  return (
    <header
      className="sticky top-0 z-50 right-0 left-0 h-14 bg-white shadow-header"
    >
      <div className="w-full py-2 px-[26px] flex justify-between items-center h-full">
        <div className="flex items-center gap-2">
          {/* {isMobile && <SidebarMobile />}
        <LogoNavbar /> */}
          <Logo width={180} height={50} />
        </div>
        <div className="flex items-center justify-end gap-9 relative">
          <div className=" flex items-center gap-5">
            <ChangeLanguage />
            <UserDropdown userProps={{ name: 'Nguyễn Đình A', src: 'https://github.com/shadcn.png' }} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
