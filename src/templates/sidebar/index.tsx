'use client';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import configSidebar from '@/configs/sidebar-admin';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
// import { removeLanguagePathName } from '@/utils/join-url';
// import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import SidebarAccordion from './sidebar-accordion';
import SidebarItem from './sidebar-item';

const Sidebar = () => {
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
    <div className="max-lg:fixed lg:sticky h-[calc(100dvh-56px)] w-[280px] top-14 left-0 bottom-0 bg-white shadow-xl flex flex-col gap-4 py-2">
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
                {!isChildren && (
                  <SidebarItem
                    title={side?.title}
                    path={newPath}
                    icon={icon}
                  />
                )}

                {isChildren && (
                  <SidebarAccordion
                    side={side}
                    index={index}
                  />
                )}
              </Fragment>
            );
          })}

        </div>
      </ScrollArea>
    </div>
  );
};

export default Sidebar;
