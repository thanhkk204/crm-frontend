'use client';
import type { FC } from 'react';
import HoverItem from '@/components/ui/hover-item';
import LinkLanguage from '@/components/ui/link-language';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';

type SidebarItemProps = {
  title?: string;
  path?: string;
  icon?: any;
  active?: boolean;
  classWapper?: string;
  hiddenHover?: boolean;
  hiddenText?: boolean;
};

const SidebarItem: FC<SidebarItemProps> = ({
  title,
  path,
  icon,
  active,
  classWapper,
  hiddenText,
}) => {
  const t = useTranslations();
  const classNameItem = 'flex items-center gap-2';
  const className = cn(
    'rounded-md text-primary select-none',
    {
      'text-black': active,
      [classNameItem]: !path,
      '!p-0': path,
      'justify-center': hiddenText,
      '!pl-5': !hiddenText,
    },
    classWapper,
  );
  const Icon = icon;

  return (
    <>
      {path && (
        <HoverItem className={className} active={active} hover="primary">
          <LinkLanguage
            href={path}
            className={cn(classNameItem, hiddenText && 'justify-center')}
          >
            {Icon && <Icon size={20} className="shrink-0" />}
            {!hiddenText && (
              <span className="text-sm font-medium truncate opacity-100 ease-in-out duration-300 transition-opacity">
                {t(title as any)}
              </span>
            )}
          </LinkLanguage>
        </HoverItem>
      )}
      {!path && (
        <HoverItem className={className} active={active} hover="primary">
          {Icon && <Icon size={20} className="shrink-0" />}
          {!hiddenText && (
            <span className="text-sm font-medium truncate opacity-100 ease-in-out duration-300 transition-opacity">
              {t(title as any)}
            </span>
          )}
        </HoverItem>
      )}
    </>
  );
};

export default SidebarItem;
