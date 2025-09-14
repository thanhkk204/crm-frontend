import type { FC, HTMLAttributes, JSX, ReactNode } from 'react';
import type { IDefaultIcon } from '@/types/default';
import { cn } from '@/utils/cn';

type PaperPorps = HTMLAttributes<HTMLDivElement>;

const Paper: FC<PaperPorps> = ({ className, children, ...props }) => {
  return (
    <div className={cn('bg-white p-6 rounded-xl', className)} {...props}>
      {children}
    </div>
  );
};

Paper.displayName = 'Paper';

type PaperHeadingPorps = HTMLAttributes<HTMLDivElement> & {
  as?: keyof JSX.IntrinsicElements;
  classNameChildren?: HTMLDivElement['className'];
  Icon?: FC<IDefaultIcon>;
  hiddenBorder?: boolean;
  endContentTitle?: ReactNode;
};

const PaperHeading: FC<PaperHeadingPorps> = ({
  className,
  children,
  title,
  as: Tag = 'h2',
  classNameChildren,
  Icon,
  hiddenBorder,
  endContentTitle,
  ...props
}) => {
  const isIcon = typeof Icon !== 'undefined';
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 flex-wrap pb-4',
        !hiddenBorder && 'border-b-[1px] border-[#EEEEEE]',
        className,
      )}
      {...props}
    >
      {title && (
        <Tag
          className={cn(
            'text-base font-medium text-black',
            isIcon && 'flex items-center gap-3',
          )}
        >
          {isIcon && <Icon size={22} />}
          {title}
          {endContentTitle}
        </Tag>
      )}
      {children && <div className={cn(classNameChildren)}>{children}</div>}
    </div>
  );
};

PaperHeading.displayName = 'PaperHeading';

const PaperItem: FC<HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn('p-6 bg-white shadow-dashboard rounded-lg', className)}
      {...props}
    >
      {children}
    </div>
  );
};

PaperItem.displayName = 'PaperItem';

const PaperIconWapper: FC<HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'flex items-center justify-center bg-[#F3F6F8] rounded-full size-11 flex-shrink-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

PaperIconWapper.displayName = 'PaperIconWapper';

export { Paper, PaperHeading, PaperIconWapper, PaperItem };
