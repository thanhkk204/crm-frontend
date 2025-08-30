'use client';
import type { LinkProps } from 'next/link';
import type { FC, PropsWithChildren } from 'react';
import { AppConfig } from '@/utils/app-config';
import { joinPathParent } from '@/utils/join-url';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { useMemo } from 'react';

type LinkLanguageProps = {
  isExternal?: boolean;
} & LinkProps &
PropsWithChildren &
Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

const LinkLanguage: FC<LinkLanguageProps> = ({
  ref,
  href,
  children,
  isExternal,
  ...props
}: LinkLanguageProps & { ref?: React.RefObject<HTMLAnchorElement | null> }) => {
  const locale = useLocale();
  const newHref = useMemo(
    () =>
      joinPathParent(
        locale === AppConfig.defaultLocale ? '' : locale,
        href as string,
      ),
    [href, locale],
  );
  return (
    <Link ref={ref} href={isExternal ? href : newHref} {...props}>
      {children}
    </Link>
  );
};

LinkLanguage.displayName = 'LinkLanguage';

export default LinkLanguage;
