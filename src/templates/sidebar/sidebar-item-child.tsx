'use client';
import type { FC } from 'react';
import LinkLanguage from '@/components/ui/link-language';
import { cn } from '@/utils/cn';
import { useTranslations } from 'next-intl';

type SidebarItemChildProps = {
  title?: string;
  href?: string;
  className?: string;
  active?: boolean;
  isAdvanced?: boolean;
};

const SidebarItemChild: FC<SidebarItemChildProps> = ({
  href,
  title,
  className,
  active,
  isAdvanced,
}) => {
  const t = useTranslations();
  const classNameItem = cn(
    'px-5 py-2 text-sm font-medium w-full text-charcoal-blue',
    !active
    && href
    && 'hover:text-charcoal-blue transition-colors block hover:underline',
    !active && !href && 'shadow bg-card rounded-sm',
    active && 'text-charcoal-blue underline',
    active && href && 'block',
    className,
  );
  return (
    <>
      {href && (
        <LinkLanguage className={classNameItem} href={href}>
          <div className="flex items-center justify-between w-full">
            {t(title as any)}
            {isAdvanced && (
              <span
                className="inline-block w-1.5 h-1.5 bg-primary rounded-full"
                title="Advanced feature"
              />
            )}
          </div>
        </LinkLanguage>
      )}

      {!href && (
        <div className={classNameItem}>
          <div className="flex items-center justify-between w-full">
            {t(title as any)}
            {isAdvanced && (
              <span
                className="inline-block w-1.5 h-1.5 bg-primary rounded-full"
                title="Advanced feature"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SidebarItemChild;
