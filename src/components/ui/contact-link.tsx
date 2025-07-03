import Link from 'next/link';
import * as React from 'react';

type ContactLinkProps = {
  href: string;
  children?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  maxWidth?: number;
};

export const ContactLink = ({
  href,
  children,
  onClick,
  maxWidth,
}: ContactLinkProps) => (
  <Link
    className="text-inherit overflow-hidden underline truncate w-full"
    target="_blank"
    onClick={onClick}
    href={href}
    style={{
      maxWidth: maxWidth ?? '100%',
    }}
  >
    {children}
  </Link>
);
