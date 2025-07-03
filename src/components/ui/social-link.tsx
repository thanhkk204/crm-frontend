import { getDisplayValueByUrlType } from '@/utils/url/get-display-value-by-url-type';
import * as React from 'react';
import { RoundedLink } from './rounded-link';

// eslint-disable-next-line react-refresh/only-export-components
export enum LinkType {
  Url = 'url',
  LinkedIn = 'linkedin',
  Twitter = 'twitter',
}

type SocialLinkProps = {
  label: string;
  href: string;
  type: LinkType;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
};

export const SocialLink = ({ label, href, onClick, type }: SocialLinkProps) => {
  const displayValue
    = getDisplayValueByUrlType({ type, href }) ?? label;

  return <RoundedLink href={href} onClick={onClick} label={displayValue} />;
};
