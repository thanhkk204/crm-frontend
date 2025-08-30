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
  isAdvanced?: boolean;
};

const SidebarItem: FC<SidebarItemProps> = ({
  title,
  path,
  icon,
  active,
  classWapper,
  hiddenText,
  isAdvanced,
}) => {
  const t = useTranslations();
  const classNameItem = 'flex items-center gap-2';
  const className = cn(
    'rounded-md select-none border border-transparent',
    {
      [classNameItem]: !path,
      'justify-center': hiddenText,
      '!pl-5': !hiddenText,
    },
    active
      ? 'text-blue-500 bg-[#eff6ff] border-blue-100 hover:text-blue-500'
      : 'text-gray-700 hover:text-gray-900',
    classWapper,
  );

  const Icon = useMemo(() => {
    return <IconMapping icon={icon} size={20} className="shrink-0" />;
  }, [icon]);

  const Content = useMemo(() => {
    return (
      <>
        {Icon}
        {!hiddenText && (
          <div className="flex items-center justify-between w-full">
            <span className="text-sm font-medium truncate opacity-100 ease-in-out duration-300 transition-opacity">
              {t(title as any)}
            </span>
            {isAdvanced && (
              <span
                className="inline-block w-1.5 h-1.5 bg-primary rounded-full"
                title="Advanced feature"
              />
            )}
          </div>
        )}
      </>
    );
  }, [title, isAdvanced, t, hiddenText, Icon]);

  return (
    <>
      <HoverItem
        className={className}
        active={active}
        hover={active ? 'reset' : 'semi'}
      >
        {path && (
          <LinkLanguage
            href={path}
            className={cn(classNameItem, hiddenText && 'justify-center')}
          >
            {Content}
          </LinkLanguage>
        )}
        {!path && <>{Content}</>}
      </HoverItem>
    </>
  );
};

export default SidebarItem;
