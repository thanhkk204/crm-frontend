'use client';
import { cn } from '@/utils/cn';
import { FaCrown, FaStar } from 'react-icons/fa6';
import { LuMoveUpRight } from 'react-icons/lu';
import { SlBadge } from 'react-icons/sl';
import { TbUsersPlus } from 'react-icons/tb';
import { TfiReload } from 'react-icons/tfi';

type CustomerTierCardProps = {
  title: string;
  count: number;
  growth: number;
  type: 'diamond' | 'gold' | 'silver' | 'bronze' | 'new' | 'return';
  className?: string;
  isActive?: boolean;
  onClick?: () => void;
};

const tierConfig = {
  diamond: {
    icon: FaCrown,
    bgColor: 'bg-yellow-50',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    textColor: 'text-gray-900',
    subtextColor: 'text-yellow-600',
    borderColor: 'bg-yellow-400',
  },
  gold: {
    icon: FaStar,
    bgColor: 'bg-yellow-50',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    textColor: 'text-gray-900',
    subtextColor: 'text-yellow-600',
    borderColor: 'bg-yellow-400',
  },
  silver: {
    icon: SlBadge,
    bgColor: 'bg-gray-50',
    iconBg: 'bg-gray-100',
    iconColor: 'text-gray-600',
    textColor: 'text-gray-900',
    subtextColor: 'text-gray-600',
    borderColor: 'bg-gray-400',
  },
  bronze: {
    icon: SlBadge,
    bgColor: 'bg-orange-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    textColor: 'text-gray-900',
    subtextColor: 'text-orange-600',
    borderColor: 'bg-orange-400',
  },
  new: {
    icon: TbUsersPlus,
    bgColor: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    textColor: 'text-gray-900',
    subtextColor: 'text-blue-600',
    borderColor: 'bg-blue-400',
  },
  return: {
    icon: TfiReload,
    bgColor: 'bg-purple-50',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    textColor: 'text-gray-900',
    subtextColor: 'text-purple-600',
    borderColor: 'bg-purple-400',
  },
};

export function CustomerTierCard({
  title,
  count,
  growth,
  type,
  className,
  isActive,
  onClick,
}: CustomerTierCardProps) {
  const config = tierConfig[type];

  return (
    <div
      className={cn(
        'relative overflow-hidden transition-all duration-300 hover:shadow-lg group cursor-pointer rounded-lg border min-w-0',
        config.bgColor,
        isActive
          ? 'border-blue-500 ring-2 ring-blue-200 shadow-lg'
          : 'border-gray-200 hover:border-gray-300',
        className,
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-pressed={isActive}
      aria-label={`Filter by ${title}`}
    >
      {/* Top border */}
      <div
        className={cn('absolute h-1 left-0 right-0 top-0', config.borderColor)}
      >
      </div>

      <div className="p-4">
        {/* Header with icon and title */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center',
              config.iconBg,
            )}
          >
            <config.icon className={config.iconColor} />
          </div>
          <div className="flex-1 min-w-0">
            <h3
              className={cn('text-sm font-medium truncate', config.textColor)}
            >
              {title}
            </h3>
            <div className="mb-3">
              <p className="text-2xl font-bold text-gray-900">{count}</p>
            </div>
          </div>
        </div>

        {/* Count */}

        {/* Growth indicator */}
        <div className="flex items-center gap-1">
          <span
            className={cn(
              'text-xs font-medium flex items-center gap-2',
              growth > 0 ? 'text-green-600' : 'text-red-600',
            )}
          >
            {growth > 0
              ? (
                  <LuMoveUpRight />
                )
              : (
                  <LuMoveUpRight className="rotate-180" />
                )}
            {growth}
            % so với tháng trước
          </span>
        </div>
      </div>
    </div>
  );
}
