'use client';
import type { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import type { FC } from 'react';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import LinkLanguage from '@/components/ui/link-language';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';

type SidebarItemProps = {
  title?: string;
  path?: string;
  icon?: keyof typeof SidebarIconMapping;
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
    'rounded-md select-none',
    {
      [classNameItem]: !path,
      'justify-center': hiddenText,
      '!pl-5': !hiddenText,
    },
    active ? 'text-white' : 'text-primary',
    classWapper,
  );

  const Icon = useMemo(() => {
    return <IconMapping icon={icon} size={20} className="shrink-0" />;
  }, [icon]);

  return (
    <>
      {path && (
        <HoverItem className={className} active={active} hover="primary">
          <LinkLanguage
            href={path}
            className={cn(classNameItem, hiddenText && 'justify-center')}
          >
            {Icon}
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
          {Icon}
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
