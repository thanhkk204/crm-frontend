'use client';
import { ArrowLeftSidebar } from '@/components/icons';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import configSidebar from '@/configs/sidebar-admin';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { cn } from '@/utils/cn';
// import { removeLanguagePathName } from '@/utils/join-url';
// import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import SidebarAccordion from './sidebar-accordion';
import SidebarCollapsed from './sidebar-collapsed';
import SidebarItem from './sidebar-item';

const Sidebar = () => {
  const { handleToggle, size, isCollapsed } = useSidebarToggle();
  // const pathName = usePathname();
  // const arrayListSidebar = useMemo(() => renderListSidebar(), []);
  // const currentActiveSidebar = useMemo(
  //   () =>
  //     findConfigSildeBar({
  //       slidebarArray: arrayListSidebar,
  //       newPathName: removeLanguagePathName(pathName),
  //     }),
  //   [arrayListSidebar, pathName],
  // );

  return (
    <div className={cn('max-lg:fixed lg:sticky h-[calc(100dvh-56px)] top-14 left-0 bottom-0 bg-white shadow-xl flex flex-col gap-4 py-2 transition-all duration-300')} style={{ width: size }}>
      <ScrollArea className="h-[calc(100%_-_16px)] px-2">
        <div className="space-y-1">
          {configSidebar?.map((side, index) => {
            const icon = side?.icon
              ? SidebarIconMapping[side?.icon]
              : undefined;
            const newPath = side?.path;
            const isChildren = side?.children && side?.children?.length > 0;
            return (
              <Fragment key={side.title}>

                {!isCollapsed && (
                  <>
                    {!isChildren && (
                      <SidebarItem
                        title={side?.title}
                        path={newPath}
                        icon={icon}
                        hiddenText={isCollapsed}
                      />
                    )}

                    {isChildren && (
                      <SidebarAccordion
                        side={side}
                        index={index}
                      />
                    )}

                  </>
                )}

                {isCollapsed && (
                  <SidebarCollapsed isChildren={isChildren} side={side} index={index} />
                )}
              </Fragment>
            );
          })}

        </div>
      </ScrollArea>
      <ArrowLeftSidebar className={cn(isCollapsed ? 'rotate-180' : '')} onClick={handleToggle} />
    </div>
  );
};

export default Sidebar;
