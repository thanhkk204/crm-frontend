/* eslint-disable react/no-array-index-key */
'use client';
import type { FC } from 'react';
import type { SidebarAccordionProps } from './sidebar-accordion';
import Tooltip from '@/components/ui/tooltip';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import SidebarItem from './sidebar-item';
import SidebarItemChild from './sidebar-item-child';

type SidebarCollapsedProps = {
  isChildren?: boolean;
  active?: boolean;
} & SidebarAccordionProps;

const SidebarCollapsed: FC<SidebarCollapsedProps> = ({
  side,
  isChildren,
  active,
  position,
}) => {
  const icon = side?.icon ? SidebarIconMapping[side?.icon] : undefined;
  return (
    <Tooltip
      delayDuration={0}
      contentProps={{
        side: 'right',
        sideOffset: 15,
        className: 'bg-transparent',
      }}
      content={(
        <div className="space-y-1 w-fit">
          <SidebarItemChild title={side?.title} />
          {isChildren && (
            <div className="shadow bg-card rounded-sm w-fit flex flex-col">
              {side?.children?.map((child, indexChild) => {
                const isHidden = child?.isHidden ?? false;
                const activeChild = active ? position?.[1] === indexChild : false;
                return (
                  !isHidden && (
                    <SidebarItemChild
                      key={indexChild}
                      href={child?.path ?? '/'}
                      title={child?.title}
                      active={activeChild}
                    />
                  )
                );
              })}
            </div>
          )}
        </div>
      )}
    >
      <div className="w-full">
        <SidebarItem
          path={!isChildren ? side?.path : undefined}
          icon={icon}
          hiddenText
          active={active}
        />
      </div>
    </Tooltip>
  );
};

export default SidebarCollapsed;
