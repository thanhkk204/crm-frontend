'use client';
import type { FC } from 'react';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';

type SidebarHeaderProps = {
  title: string;
  isCollapsed?: boolean;
};

const SidebarHeader: FC<SidebarHeaderProps> = ({ title, isCollapsed }) => {
  const t = useTranslations();
  return (
    <div
      className={cn(
        'uppercase flex items-center',
        isCollapsed ? 'p-2 justify-center text-center' : 'pl-5 h-[36px]',
      )}
    >
      <span className="text-[12px] leading-5">{t(title as any)}</span>
    </div>
  );
};

export default SidebarHeader;
