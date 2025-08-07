/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import type { View } from '@/generated/graphql';
import type { ISidebar } from '@/types/sidebar';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { Switch } from '@/components/shadcn-ui/switch';
import Logo from '@/components/ui/logo';
import { dynamicPaths } from '@/configs/dynamic-paths';
import configSidebar from '@/configs/sidebar-admin';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { useViews } from '@/contexts/views-provider';
import { useWorkspaceFavorites } from '@/hooks/favorites/use-workspace-favorites';
import { useSortedObjectMetadataItems } from '@/hooks/object-metadata/use-sorted-object-metadata-items';
import { cn } from '@/utils/cn';
import { formatReplaceKey, joinPathParent } from '@/utils/join-url';
import { findConfigSildeBar, renderListSidebar } from '@/utils/sidebar';
import { usePathname } from 'next/navigation';
import { Fragment, useCallback, useMemo, useState } from 'react';
import SidebarAccordion from './sidebar-accordion';
import SidebarCollapsed from './sidebar-collapsed';
import SidebarItem from './sidebar-item';

const Sidebar = () => {
  const { handleToggle, isCollapsed, size } = useSidebarToggle();
  const { handleFindObjItems } = useObjectItemsProvider();
  const { workspaceFavoritesObjectMetadataItems } = useWorkspaceFavorites();
  const [isShowAdvanced, setIsShowAdvanced] = useState(false);
  const objectMetadataItemsForNavigationItems = useSortedObjectMetadataItems(workspaceFavoritesObjectMetadataItems);
  const { handleFilterViewByObjectItem } = useViews();
  const pathName = usePathname();
  const arrayListSidebar = useMemo(() => renderListSidebar(), []);

  const renderDynamicSidebar = useCallback((views?: View[], path?: string): ISidebar['children'] => {
    const isChildren = (views ?? [])?.length > 1;
    return isChildren
      ? (views ?? []).map((view) => {
          const name = view?.name ?? '';
          const pathView = `${path}?viewId=${view?.id}`;
          return {
            title: name,
            path: pathView,
          };
        })
      : [];
  }, []);

  // Filter sidebar items based on isAdvanced property
  const filteredConfigSidebar = useMemo(() => {
    return configSidebar.map((sidebarItem) => {
      let childrenItems = sidebarItem?.children || [];
      const nameSingular = sidebarItem?.nameSingular ?? '';
      if (nameSingular) {
        const objectItem = handleFindObjItems(nameSingular);
        const viewChildren = handleFilterViewByObjectItem(objectItem?.id) ?? [];
        const childrenDynamic = renderDynamicSidebar(viewChildren, sidebarItem?.path) ?? [];
        childrenItems = [...childrenItems, ...childrenDynamic];
      }

      if (childrenItems?.length <= 0) {
        return sidebarItem;
      }

      return {
        ...sidebarItem,
        children: childrenItems.filter((child) => {
          return !child.isAdvanced || (child.isAdvanced && isShowAdvanced);
        }),
      };
    });
  }, [isShowAdvanced, handleFindObjItems, handleFilterViewByObjectItem, renderDynamicSidebar]);

  const dynamicConfigSidebar = useMemo(() => {
    return objectMetadataItemsForNavigationItems?.map((objectItem): ISidebar => {
      const labelPlural = objectItem?.labelPlural;
      const strIcon = objectItem?.icon as keyof typeof SidebarIconMapping;
      const path = joinPathParent(formatReplaceKey(dynamicPaths.objects, objectItem?.namePlural));
      const viewChildren = handleFilterViewByObjectItem(objectItem?.id) ?? [];
      return {
        title: labelPlural,
        icon: strIcon,
        path,
        children: renderDynamicSidebar(viewChildren, path),
      };
    });
  }, [objectMetadataItemsForNavigationItems, handleFilterViewByObjectItem, renderDynamicSidebar]);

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
      <div
        className={cn('z-[12] fixed top-0 left-0 bottom-0 bg-white shadow-xl flex flex-col gap-4 pb-2 max-lg:w-60 transition-all duration-300', isCollapsed && 'max-lg:-left-[200%]')}
        style={{ width: `${size}px` }}
      >
        <div className="flex items-center justify-center p-2 border-b border-gray-200 h-[60px] flex-shrink-0">
          <Logo width={200} height={50} />
        </div>

        <ScrollArea className="h-[calc(100%_-_16px)] px-2">
          <div className="space-y-1">
            {/* {workspaceFavorites.length > 0 && (
              <div className="mt-4">
                <h4 className="px-2 py-1 text-xs font-semibold text-gray-400">
                  FAVORITES
                </h4>
                <div className="space-y-1">
                  {workspaceFavorites.map((fav) => {
                    const isActive = pathName === fav.link;
                    return (
                      <Fragment key={fav.id}>
                        {!isCollapsed && (
                          <SidebarItem
                            title={fav.labelIdentifier}
                            path={fav.link}
                            icon={fav.Icon as keyof typeof SidebarIconMapping}
                            hiddenText={isCollapsed}
                            active={isActive}
                          />
                        )}
                        {isCollapsed && (
                          <SidebarCollapsed
                            side={{
                              title: fav.labelIdentifier,
                              path: fav.link,
                              icon: fav.Icon as keyof typeof SidebarIconMapping,
                            }}
                            index={0}
                            position={[]}
                            active={isActive}
                          />
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            )} */}
            {([...filteredConfigSidebar, ...dynamicConfigSidebar])?.map((side, index) => {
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
                          icon={side?.icon}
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
          </div>
        </ScrollArea>

        {/* <ArrowLeftSidebar className={cn(!isCollapsed && 'rotate-0', 'max-lg:hidden')} onClick={handleToggle} /> */}
        {!isCollapsed && (
          <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500 bg-gray-100 rounded-md">
            <p>Advanced</p>
            <Switch
              checked={isShowAdvanced}
              onCheckedChange={() => {
                const newValue = !isShowAdvanced;
                setIsShowAdvanced(newValue);
                console.warn('Advanced mode toggled:', newValue);
              }}
            />
          </div>
        )}
      </div>
      <div role="button" className={cn('fixed inset-0 bg-black/40 z-10 lg:hidden', isCollapsed ? 'opacity-0 invisible' : 'opacity-100 visible')} onClick={handleToggle}></div>
    </>
  );
};

export default Sidebar;
