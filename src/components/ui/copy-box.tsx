/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { FC, HTMLAttributes, PropsWithChildren } from 'react';
import type { TooltipsProps } from './tooltip';
import { useCopy } from '@/hooks/client/use-copy';
import { useTranslations } from 'next-intl';
import Tooltip from './tooltip';

type CopyBoxProps = {
  text: string;
} & PropsWithChildren &
HTMLAttributes<HTMLDivElement> &
Pick<TooltipsProps, 'contentProps'>;

const CopyBox: FC<CopyBoxProps> = ({
  children,
  text,
  contentProps,
  ...props
}) => {
  const { onClose, handleCopy, isCopy } = useCopy();
  const t = useTranslations();

  return (
    <Tooltip
      tooltipProps={{
        open: isCopy,
        onOpenChange: onClose,
        disableHoverableContent: true,
      }}
      contentProps={contentProps}
      content={t('partial.copy_success' as any)}
    >
      <div onClick={() => handleCopy(text)} {...props}>
        {children}
      </div>
    </Tooltip>
  );
};

export default CopyBox;
