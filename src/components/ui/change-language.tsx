'use client';
import { locales } from '@/configs/locales';
import { cn } from '@/utils/cn';
import { joinPathParent, removeLanguagePathName } from '@/utils/join-url';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';
import HoverItem from './hover-item';

const ChangeLanguage = () => {
  const locale = useLocale();
  const pathName = usePathname();

  const newPathName = removeLanguagePathName(pathName);

  const currentLanguage = useMemo(
    () => locales?.find(item => item?.locale === locale),
    [locale],
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger style={{ outline: 'none' }}>
        <HoverItem className="!p-1.5">
          <Image
            width={40}
            height={40}
            className="object-cover size-6 rounded-full"
            alt={currentLanguage?.title ?? 'country'}
            src={currentLanguage?.logo ?? ''}
            priority
          />
        </HoverItem>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[200px]">
        <DropdownMenuGroup className="space-y-[2px]">
          {locales?.map((item) => {
            const name = item?.title;
            const active = item?.locale === locale;
            return (
              <DropdownMenuItem
                asChild
                key={item?.locale}
                className={cn(
                  'cursor-pointer',
                  active && '!bg-accent !text-accent-foreground',
                )}
              >
                <Link href={joinPathParent(item?.locale, newPathName)}>
                  {item?.logo && (
                    <Image
                      src={item?.logo}
                      alt={name ?? 'contry'}
                      width={25}
                      height={16}
                      className="object-cover rounded-none"
                      loading="lazy"
                    />
                  )}

                  <span className="font-medium text-sm">{name}</span>
                </Link>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ChangeLanguage;
