'use client';
import type { FC, HTMLAttributes, PropsWithChildren, ReactNode } from 'react';
import type { BadgeProps } from '../shadcn-ui/badge';
import type { ButtonProps } from '../shadcn-ui/button';
import type { IconMappingProps } from './icon-mapping';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import { Icon123, IconChevronLeft, IconX } from '@tabler/icons-react';
import { cn } from '@/utils/cn';
import { Badge } from '../shadcn-ui/badge';
import { Button } from '../shadcn-ui/button';
import HoverItem from './hover-item';
import IconMapping from './icon-mapping';
import { SelectorWithIcon } from './selector';

type ElementDefaultProps = HTMLAttributes<HTMLDivElement>;

export type FilterButtonProps = {} & ButtonProps & {
  ref?: React.RefObject<HTMLButtonElement | null>;
};

export const FilterDropdownButton = ({
  ref,
  children,
  className,
  ...props
}: FilterButtonProps) => {
  return (
    <Button
      size="sm"
      variant="ghost"
      className={cn('h-6 gap-1 text-sm select-none', className)}
      ref={ref}
      {...props}
    >
      {children}
    </Button>
  );
};

type FilterDropdownMenuItemProps = {
  label?: string;
  isChevron?: boolean;
  iconChevron?: IconMappingProps['icon'];
  endContent?: ReactNode;
} & ElementDefaultProps
& Pick<IconMappingProps, 'icon'>;

export const FilterDropdownMenuItem = ({
  icon,
  label,
  isChevron,
  iconChevron,
  className,
  endContent,
  ...props
}: FilterDropdownMenuItemProps) => {
  return (
    <div
      className={cn(
        'cursor-pointer text-999999 flex items-center justify-between gap-3 w-full',
        className,
      )}
      {...props}
    >
      <SelectorWithIcon
        className={cn(
          'flex-1 [&>span]:flex-1',
          isChevron && 'w-[calc(100%-28px)]',
        )}
        icon={(
          <IconMapping icon={icon as any} size={16}>
            <Icon123 size={16} />
          </IconMapping>
        )}
        title={label}
      />
      {isChevron && (
        <IconMapping
          icon={iconChevron ?? 'IconChevronRight'}
          size={16}
          className="flex-shrink-0"
        />
      )}
      {endContent}
    </div>
  );
};

type FilterWrapperScrollProps = {
  className?: string;
} & PropsWithChildren;

export const FilterWrapperScroll = ({
  className,
  children,
}: FilterWrapperScrollProps) => {
  return (
    <div
      className={cn(
        'max-h-96 p-1 overflow-x-hidden overflow-y-auto custom_scroll',
        className,
      )}
    >
      {children}
    </div>
  );
};

type FilterViewButtonProps = {
  label?: string;
  subFieldName?: string;
  displayValue?: string;
  direction?: IApplyOneRecordFilter['direction'];
  icon?: any;
  onClose?: () => void;
} & BadgeProps;

export const FilterViewButton = ({
  label,
  subFieldName,
  displayValue,
  direction,
  icon,
  onClose,
  className,
  ...props
}: FilterViewButtonProps) => {
  const isDirection = !!direction;
  return (
    <Badge
      className={cn(
        'h-[26px] text-[#1961ed] !rounded bg-[#f5f9fd] border-[#edf2fe] flex items-center gap-1 w-fit cursor-pointer px-2 select-none',
        className,
      )}
      variant="outline"
      {...props}
    >
      <IconMapping
        icon={
          isDirection
            ? direction === 'asc'
              ? 'IconArrowUp'
              : 'IconArrowDown'
            : icon
        }
        size={14}
      />

      <div className="flex items-center gap-1">
        <span className="text-sm">
          {label}
          {' '}
          {subFieldName && `/ ${subFieldName}`}
          {!isDirection && ':'}
        </span>
        {!isDirection && <span className="text-sm">{displayValue}</span>}
      </div>
      <HoverItem
        className="p-[2px] rounded flex items-center justify-center hover:bg-[#e2ecfd] !text-current"
        onClick={() => onClose?.()}
      >
        <IconX size={14} />
      </HoverItem>
    </Badge>
  );
};

type FilterBackButtonHeaderProps = {
  onBack?: () => void;
  label?: string;
} & HTMLAttributes<HTMLDivElement>;

export const FilterBackButtonHeader: FC<FilterBackButtonHeaderProps> = ({
  onBack,
  label,
  className,
  ...props
}) => {
  return (
    <div className={cn('flex items-center gap-2 h-7', className)} {...props}>
      <HoverItem className="rounded p-1 text-999999" onClick={onBack}>
        <IconChevronLeft size={16} />
      </HoverItem>
      <span className="select-none">{label}</span>
    </div>
  );
};
