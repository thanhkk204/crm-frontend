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
};

const SidebarItemChild: FC<SidebarItemChildProps> = ({
  href,
  title,
  className,
  active,
}) => {
  const t = useTranslations();
  const classNameItem = cn(
    'px-5 py-2 text-sm font-medium w-fit text-charcoal-blue',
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
          {t(title as any)}
        </LinkLanguage>
      )}

      {!href && <div className={classNameItem}>{t(title as any)}</div>}
    </>
  );
};

export default SidebarItemChild;
