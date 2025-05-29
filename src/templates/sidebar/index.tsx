/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import { ArrowLeftSidebar } from '@/components/icons';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { dynamicPaths } from '@/configs/dynamic-paths';
import configSidebar from '@/configs/sidebar-admin';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { cn } from '@/utils/cn';
import { formatReplaceKey, joinPathParent } from '@/utils/join-url';
import { findConfigSildeBar, renderListSidebar } from '@/utils/sidebar';
import { usePathname } from 'next/navigation';
import { Fragment, useMemo } from 'react';
import SidebarAccordion from './sidebar-accordion';
import SidebarCollapsed from './sidebar-collapsed';
import SidebarItem from './sidebar-item';

const Sidebar = () => {
  const { handleToggle, isCollapsed } = useSidebarToggle();
  const { objectItems } = useObjectItemsProvider();
  const pathName = usePathname();
  const arrayListSidebar = useMemo(() => renderListSidebar(), []);
  const currentActiveSidebar = useMemo(
    () =>
      findConfigSildeBar({
        slidebarArray: arrayListSidebar,
        newPathName: pathName,
      }),
    [arrayListSidebar, pathName],
  );
  return (
    <>
      <div className={cn('z-[12] max-lg:fixed lg:sticky h-[calc(100dvh-56px)] top-14 left-0 bottom-0 bg-white shadow-xl flex flex-col gap-4 py-2', isCollapsed && 'max-lg:-left-[200%]')}>
        <ScrollArea className="h-[calc(100%_-_16px)] px-2">
          <div className="space-y-1">
            {configSidebar?.map((side, index) => {
              const icon = side?.icon
                ? SidebarIconMapping[side?.icon]
                : undefined;
              const newPath = side?.path;
              const isChildren = side?.children && side?.children?.length > 0;
              const activeParent = currentActiveSidebar?.position?.[0] === index;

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
                          active={activeParent}
                        />
                      )}

                      {isChildren && (
                        <SidebarAccordion
                          side={side}
                          index={index}
                          active={activeParent}
                          position={currentActiveSidebar?.position}
                        />
                      )}

                    </>
                  )}

                  {isCollapsed && (
                    <SidebarCollapsed isChildren={isChildren} side={side} index={index} position={currentActiveSidebar?.position} active={activeParent} />
                  )}
                </Fragment>
              );
            })}

            {(objectItems?.length) > 0 && (
              <>
                {objectItems?.map((obj) => {
                  const path = joinPathParent(formatReplaceKey(dynamicPaths.objects, obj?.node?.namePlural));
                  const icon = obj?.node?.icon
                    ? SidebarIconMapping[obj?.node?.icon as keyof typeof SidebarIconMapping]
                    : undefined;
                  const isActive = pathName === path;
                  return (
                    <SidebarItem
                      key={obj?.node?.id}
                      title={obj?.node?.labelPlural}
                      path={path}
                      icon={icon}
                      hiddenText={isCollapsed}
                      active={isActive}
                    />
                  );
                })}
              </>
            )}

          </div>
        </ScrollArea>
        <ArrowLeftSidebar className={cn(!isCollapsed && 'rotate-0', 'max-lg:hidden')} onClick={handleToggle} />
      </div>
      <div role="button" className={cn('fixed inset-0 bg-black/40 z-10 lg:hidden', isCollapsed ? 'opacity-0 invisible' : 'opacity-100 visible')} onClick={handleToggle}></div>
    </>
  );
};

export default Sidebar;
