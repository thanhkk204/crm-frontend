'use client';
import type { FC } from 'react';
import type { ISidebar } from '@/types/sidebar';
import { memo } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/shadcn-ui/accordion';
import { cn } from '@/utils/cn';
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
            '!pl-5 !pr-3 !py-2 !rounded-md flex items-center hover:no-underline [&>svg]:cursor-pointer',
            active
              ? 'text-blue-500 !bg-blue-50 border-blue-100 hover:text-blue-500'
              : 'text-gray-700 hover:text-gray-900',
          )}
        >
          <SidebarItem
            title={side?.title}
            icon={side?.icon}
            classWapper="!px-0 !py-0 !bg-transparent !text-inherit w-full"
          />
        </AccordionTrigger>
        <AccordionContent className="!pb-0">
          <div className="pl-7 text-charcoal-gray w-full">
            {side?.children?.map((child, indexChild) => {
              const activeChild = active ? position?.[1] === indexChild : false;
              const isHidden = child?.isHidden ?? false;
              return (
                !isHidden && (
                  <SidebarItemChild
                    key={child?.path}
                    href={child?.path ?? '/'}
                    title={child?.title}
                    active={activeChild}
                    isAdvanced={child?.isAdvanced}
                    className={cn(
                      'relative before:-translate-y-1/2 before:-left-2 before:rounded-bl-[10px] before:absolute before:w-[18px] before:border-l-2 before:border-b-[2px] before:border-[#dbdbdb]',
                      'before:h-[50%]',
                      'after:absolute after:border-l-2 after:-left-2 after:top-0',
                      indexChild !== (side?.children?.length ?? 0) - 1
                      && 'after:h-full',
                    )}
                  />
                )
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default memo(SidebarAccordion);
