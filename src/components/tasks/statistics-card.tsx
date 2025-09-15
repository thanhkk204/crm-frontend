import type { FC, ReactNode } from 'react';
import type { CardUIProps } from '../core-ui/card-ui';
import type { IconMappingProps } from '../ui/icon-mapping';
import { cn } from '@/utils/cn';

import { cva } from 'class-variance-authority';
import CardUI from '../core-ui/card-ui';
import IconMapping from '../ui/icon-mapping';

type keyColorHover = Exclude<CardUIProps['gradientForm'], undefined | null>;

// eslint-disable-next-line react-refresh/only-export-components
export const cardHoverColorVariants = cva(
  'transition-colors border bg-gradient-to-br',
  {
    variants: {
      color: {
        blue: [
          'data-[active=true]:from-blue-100 data-[active=true]:to-blue-50 data-[active=true]:border-blue-300',
          'hover:data-[active=false]:from-blue-100 hover:data-[active=false]:to-blue-50 hover:data-[active=false]:border-blue-200',
          'text-blue-600 [&>div>div[data-type=desc]]:text-blue-500',
        ].join(' '),

        green: [
          'data-[active=true]:from-green-100 data-[active=true]:to-green-50 data-[active=true]:border-green-300',
          'hover:data-[active=false]:from-green-100 hover:data-[active=false]:to-green-50 hover:data-[active=false]:border-green-200',
          'text-green-600 [&>div>div[data-type=desc]]:text-green-500',
        ].join(' '),

        purple: [
          'data-[active=true]:from-purple-100 data-[active=true]:to-purple-50 data-[active=true]:border-purple-300',
          'hover:data-[active=false]:from-purple-100 hover:data-[active=false]:to-purple-50 hover:data-[active=false]:border-purple-200',
          'text-purple-600 [&>div>div[data-type=desc]]:text-purple-500',
        ].join(' '),

        orange: [
          'data-[active=true]:from-orange-100 data-[active=true]:to-orange-50 data-[active=true]:border-orange-300',
          'hover:data-[active=false]:from-orange-100 hover:data-[active=false]:to-orange-50 hover:data-[active=false]:border-orange-200',
          'text-orange-600 [&>div>div[data-type=desc]]:text-orange-500',
        ].join(' '),

        gray: [
          'data-[active=true]:from-gray-100 data-[active=true]:to-gray-50 data-[active=true]:border-gray-300',
          'hover:data-[active=false]:from-gray-100 hover:data-[active=false]:to-gray-50 hover:data-[active=false]:border-gray-200',
          'text-gray-600 [&>div>div[data-type=desc]]:text-gray-500',
        ].join(' '),

        red: [
          'data-[active=true]:from-red-100 data-[active=true]:to-red-50 data-[active=true]:border-red-300',
          'hover:data-[active=false]:from-red-100 hover:data-[active=false]:to-red-50 hover:data-[active=false]:border-red-200',
          'text-red-600 [&>div>div[data-type=desc]]:text-red-500',
        ].join(' '),

        yellow: [
          'data-[active=true]:from-yellow-100 data-[active=true]:to-yellow-50 data-[active=true]:border-yellow-300',
          'hover:data-[active=false]:from-yellow-100 hover:data-[active=false]:to-yellow-50 hover:data-[active=false]:border-yellow-200',
          'text-yellow-600 [&>div>div[data-type=desc]]:text-yellow-500',
        ].join(' '),

        indigo: [
          'data-[active=true]:from-indigo-100 data-[active=true]:to-indigo-50 data-[active=true]:border-indigo-300',
          'hover:data-[active=false]:from-indigo-100 hover:data-[active=false]:to-indigo-50 hover:data-[active=false]:border-indigo-200',
          'text-indigo-600 [&>div>div[data-type=desc]]:text-indigo-500',
        ].join(' '),

        cyan: [
          'data-[active=true]:from-cyan-100 data-[active=true]:to-cyan-50 data-[active=true]:border-cyan-300',
          'hover:data-[active=false]:from-cyan-100 hover:data-[active=false]:to-cyan-50 hover:data-[active=false]:border-cyan-200',
          'text-cyan-600 [&>div>div[data-type=desc]]:text-cyan-500',
        ].join(' '),

        teal: [
          'data-[active=true]:from-teal-100 data-[active=true]:to-teal-50 data-[active=true]:border-teal-300',
          'hover:data-[active=false]:from-teal-100 hover:data-[active=false]:to-teal-50 hover:data-[active=false]:border-teal-200',
          'text-teal-600 [&>div>div[data-type=desc]]:text-teal-500',
        ].join(' '),
      } satisfies Record<keyColorHover, string>,
    },
    defaultVariants: {
      color: 'blue',
    },
  },
);

export type StatisticsCardProps = {
  title?: string;
  color?: keyColorHover;
  active?: boolean;
  icon?: IconMappingProps['icon'];
  fallBackIcon?: ReactNode;
  value?: number | string;
  suffix?: ReactNode;
  rato?: ReactNode;
};

const StatisticsCard: FC<StatisticsCardProps> = ({
  title,
  color = 'blue',
  active,
  icon,
  fallBackIcon,
  value = 0,
  suffix = 'so với tháng trước',
  rato,
}) => {
  return (
    <CardUI
      data-active={!!active}
      rounded="lg"
      gradientForm={color}
      border={color}
      className={cn(
        'cursor-pointer transition-all duration-200 flex items-center justify-between',
        cardHoverColorVariants({ color }),
      )}
      shadow="md"
    >
      <div>
        <div className="text-sm text-gray-600">{title}</div>
        <div className={cn('text-2xl font-bold text-current')}>{value}</div>
        <div data-type="desc" className="text-xs mt-1">
          {rato}
          {' '}
          {suffix}
        </div>
      </div>
      <IconMapping icon={icon} className="w-8 h-8 text-current">
        {fallBackIcon}
      </IconMapping>
    </CardUI>
  );
};

export default StatisticsCard;
