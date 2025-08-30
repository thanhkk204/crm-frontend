import type { MouseEvent } from 'react';
import { cn } from '@/utils/cn';
import { isNonEmptyString } from '@sniptt/guards';
import Link from 'next/link';

type RoundedLinkProps = {
  href: string;
  label?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  className?: string;
};

export const RoundedLink = ({
  label,
  href,
  onClick,
  className,
}: RoundedLinkProps) => {
  if (!isNonEmptyString(label)) {
    return <></>;
  }

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();

    onClick?.(event);
  };

  return (
    <Link
      className={cn(
        'hover:bg-[#00000005] inline-flex font-medium gap-2 cursor-pointer select-none text-333333 overflow-hidden truncate min-w-fit text-xs px-1 py-[2px] bg-[#00000005] border border-d6d6d6 rounded-3xl',
        className,
      )}
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={handleClick}
    >
      {label}
    </Link>
  );
};
