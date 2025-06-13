import type { FieldLinksValue } from '@/types/fieldDataTypes';
import { RoundedLink } from '@/components/ui/rounded-link';
import { LinkType, SocialLink } from '@/components/ui/social-link';
import { isDefined } from '@/utils/isDefined';
import { checkUrlType } from '@/utils/url/check-url-type';
import { getAbsoluteUrlOrThrow } from '@/utils/url/get-absolute-url-or-throw';
import { getUrlHostnameOrThrow } from '@/utils/url/get-url-hostname-or-throw';
import { Fragment, useMemo } from 'react';

type LinksDisplayProps = {
  value?: FieldLinksValue;
};

export const LinksDisplay = ({ value }: LinksDisplayProps) => {
  const links = useMemo(
    () =>
      [
        value?.primaryLinkUrl
          ? {
              url: value.primaryLinkUrl,
              label: value.primaryLinkLabel,
            }
          : null,
        ...(value?.secondaryLinks ?? []),
      ]
        .filter(isDefined)
        .map(({ url, label }) => {
          let absoluteUrl = '';
          let hostname = '';
          try {
            absoluteUrl = getAbsoluteUrlOrThrow(url);
            hostname = getUrlHostnameOrThrow(absoluteUrl);
          } catch {
            absoluteUrl = '';
            hostname = '';
          }
          return {
            url: absoluteUrl,
            label: label || hostname,
            type: checkUrlType(absoluteUrl),
          };
        }),
    [value?.primaryLinkLabel, value?.primaryLinkUrl, value?.secondaryLinks],
  );

  return (
    <div className="flex items-center gap-1">
      {links.map(({ url, label, type }, index) => {
        const key = `${url}-${index}`;
        return (
          <Fragment key={key}>
            {type === LinkType.LinkedIn || type === LinkType.Twitter
              ? (
                  <SocialLink href={url} type={type} label={label} />
                )
              : (
                  <RoundedLink href={url} label={label} />
                )}
          </Fragment>
        );
      },
      )}
    </div>
  );
};
