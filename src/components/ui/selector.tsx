import type { FC, HTMLProps, JSX, PropsWithChildren, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ISelectorDefaultProps = HTMLProps<HTMLDivElement>;

export type ISelectorWrapperProps = {
  resetFlex?: boolean;
} & ISelectorDefaultProps;

export const SelectorWrapper: FC<ISelectorWrapperProps> = ({
  children,
  className,
  resetFlex,
  ...props
}) => {
  return (
    <div
      className={cn(
        'border p-4 rounded-md bg-luminous-white',
        !resetFlex && 'flex items-center gap-3',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const SelectorListWrapper: FC<ISelectorDefaultProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'border rounded-md bg-luminous-white [&>*]:border-0 [&>*]:rounded-none [&>:not(:first-child)]:!border-t overflow-hidden',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const SelectorWrapperIcon: FC<ISelectorDefaultProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'border-2 bg-white rounded-sm flex items-center justify-center h-7 w-7',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export type ISelectorTitleProps = {
  as?: keyof JSX.IntrinsicElements;
} & PropsWithChildren &
Pick<HTMLProps<HTMLElement>, 'className' | 'id' | 'style'>;

export const SelectorTitle: FC<ISelectorTitleProps> = ({
  children,
  as: Tag = 'h4',
  className,
  ...props
}) => {
  return (
    <Tag
      className={cn('text-sm font-medium text-333333', className)}
      {...props}
    >
      {children}
    </Tag>
  );
};

export const SelectorDescription: FC<ISelectorTitleProps> = ({
  children,
  as: Tag = 'span',
  className,
  ...props
}) => {
  return (
    <Tag className={cn('text-sm text-gray-400', className)} {...props}>
      {children}
    </Tag>
  );
};

type SelectorWithIconProps = {
  icon?: ReactNode;
} & ISelectorDefaultProps;

export const SelectorWithIcon: FC<SelectorWithIconProps> = ({
  title,
  icon,
  className,
  ...props
}) => {
  return (
    <div
      className={cn('text-999999 flex items-center gap-2 text-sm', className)}
      {...props}
    >
      {icon}
      <span className="truncate">{title}</span>
    </div>
  );
};
