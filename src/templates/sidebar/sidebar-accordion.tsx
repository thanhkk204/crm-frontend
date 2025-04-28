'use client';
import type { ISidebar } from '@/types/sidebar';
import type { FC } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/shadcn-ui/accordion';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import { cn } from '@/utils/cn';
import { memo } from 'react';
import SidebarItem from './sidebar-item';
import SidebarItemChild from './sidebar-item-child';

export type SidebarAccordionProps = {
  side: ISidebar;
  index: number;
  active?: boolean;
  position?: number[];
};

const SidebarAccordion: FC<SidebarAccordionProps> = ({
  side,
  index,
  active,
  position,
}) => {
  const icon = side?.icon ? SidebarIconMapping[side?.icon] : undefined;

  return (
    <Accordion
      type="single"
      defaultValue={active ? index?.toString() : undefined}
      className="!px-0"
      collapsible
    >
      <AccordionItem
        value={index?.toString()}
        aria-label={side?.title}
        className="!py-0 !border-0"
      >
        <AccordionTrigger
          className={cn(
            '!pl-5 !pr-3 !py-2 !rounded-md flex items-center hover:no-underline',
            active
              ? 'text-charcoal-blue bg-semi-transparent'
              : 'hover:text-charcoal-blue hover:bg-semi-transparent text-charcoal-gray',
          )}
        >
          <SidebarItem
            title={side?.title}
            icon={icon}
            classWapper="!px-0 !py-0 !bg-transparent !text-inherit w-full"
          />
        </AccordionTrigger>
        <AccordionContent className="!pb-0">
          <div className="pl-7 text-charcoal-gray w-full">
            {side?.children?.map((child, indexChild) => {
              const activeChild = active ? position?.[1] === indexChild : false;
              return (
                <SidebarItemChild
                  key={child?.path}
                  href={child?.path ?? '/'}
                  title={child?.title}
                  active={activeChild}
                />
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default memo(SidebarAccordion);
