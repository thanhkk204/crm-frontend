import type { FC } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import BadgeStatus from '@/components/ui/badge-status';
import LinkLanguage from '@/components/ui/link-language';
import { SelectorWrapper } from '@/components/ui/selector';
import { IconArrowUpRight, IconBolt, IconPlus } from '@tabler/icons-react';
import Image from 'next/image';
import { Fragment, useMemo } from 'react';

export type IntegrationBoxProps = {
  images?: string[] | string;
  title: string;
  href: string;
  type?: 'Soon' | 'Add' | 'Active' | 'Use';
  textBtn?: string;
};

const IntegrationBox: FC<IntegrationBoxProps> = ({
  images,
  title,
  href,
  type,
  textBtn,
}) => {
  const isAdd = type === 'Add';
  const isUse = type === 'Use';
  const isActive = type === 'Active';
  const isSoon = type === 'Soon';
  const newImages = useMemo(() => {
    if (!images) {
      return [];
    }
    return (!!images && Array.isArray(images) ? images : [images]) ?? [];
  }, [images]);
  return (
    <SelectorWrapper className="flex items-center justify-between gap-5 p-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-d6d6d6">
          {newImages?.map((image, idx) => {
            return (
              // eslint-disable-next-line react/no-array-index-key
              <Fragment key={`${image}-${idx}`}>
                {idx > 0 && <div>→</div>}
                <Image src={image} alt="image" width={24} height={24} />
              </Fragment>
            );
          })}
        </div>
        {title && <span className="text-sm">{title}</span>}
      </div>
      <div className="flex items-center">
        {!isActive && !isSoon && (
          <Button variant="outline" size="sm" className="h-6">
            <LinkLanguage
              href={href}
              target={!isAdd ? '_blank' : undefined}
              isExternal={!!isAdd}
              className="flex items-center gap-1"
            >
              {isAdd && <IconPlus />}
              {isUse && <IconBolt />}
              {!isAdd && !isUse && <IconArrowUpRight />}
              {isAdd ? 'Add' : isUse ? 'Use' : textBtn}
            </LinkLanguage>
          </Button>
        )}
        {type === 'Active' && <BadgeStatus>Active</BadgeStatus>}
        {type === 'Soon' && (
          <Badge className="!rounded-full bg-0000000a hover:bg-0000000a text-b3b3b3 select-none">
            Soon
          </Badge>
        )}
      </div>
    </SelectorWrapper>
  );
};

export default IntegrationBox;
