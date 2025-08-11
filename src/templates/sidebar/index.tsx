/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { View } from '@/generated/graphql';
import type { ISidebar } from '@/types/sidebar';
import { SelectField } from '@/components/custom-fields/select-field';
import TextWithIcon from '@/components/design/text-with-icon';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import NavToggle from '@/components/ui/nav-toggle';
import { optionsAccess } from '@/configs/options/access';
import configSidebar from '@/configs/sidebar-admin';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { useViews } from '@/contexts/views-provider';
import { cn } from '@/utils/cn';
import { findConfigSildeBar, renderListSidebar } from '@/utils/sidebar';
import { usePathname } from 'next/navigation';
import { Fragment, useCallback, useMemo } from 'react';
import SidebarAccordion from './sidebar-accordion';
import SidebarCollapsed from './sidebar-collapsed';
import SidebarItem from './sidebar-item';

const Sidebar = () => {
  const { handleToggle, isCollapsed, size } = useSidebarToggle();
  const { handleFindObjItems } = useObjectItemsProvider();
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
        children: childrenItems,
      };
    });
  }, [handleFindObjItems, handleFilterViewByObjectItem, renderDynamicSidebar]);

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
        className={cn('z-[12] fixed top-0 left-0 bottom-0 bg-white shadow-xl flex flex-col pb-2 max-lg:w-60 transition-all duration-300', isCollapsed && 'max-lg:-left-[200%]')}
        style={{ width: `${size}px` }}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 h-[80px] flex-shrink-0 gap-2 transition-none">
          {!isCollapsed && (
            <TextWithIcon
              childrenWrapper="V"
              classNameTitle="text-xl font-bold truncate"
              title="ViLead CRM"
              description="Admin Dashboard"
              classNameIcon="flex-shrink-0 size-9 justify-center items-center flex bg-blue-600 text-white"
            />
          )}
          <NavToggle />
        </div>
        {!isCollapsed && (
          <div className="px-4 py-3 border-b">
            <SelectField
              selected="admin"
              options={optionsAccess}
              label="Quyền truy cập"
            />
          </div>
        )}

        <ScrollArea className="h-[calc(100%_-_16px)] p-4">
          <div className="space-y-1">
            {([...filteredConfigSidebar])?.map((side, index) => {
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
        {/* {!isCollapsed && (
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
        )} */}
      </div>
      <div role="button" className={cn('fixed inset-0 bg-black/40 z-10 lg:hidden', isCollapsed ? 'opacity-0 invisible' : 'opacity-100 visible')} onClick={handleToggle}></div>
    </>
  );
};

export default Sidebar;
