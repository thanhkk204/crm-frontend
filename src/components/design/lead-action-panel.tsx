import type { FC } from 'react';
import type { BadgeUrgentProps } from '../core-ui/badge-urgent';
import { ACTION_INSIGHTS } from '@/types/ai';
import { randomColorArr } from '@/utils/clients/ai-insights';
import { cn } from '@/utils/cn';
import BadgeUrgent from '../core-ui/badge-urgent';
import ButtonCustom from '../core-ui/button-custom';
import { Skeleton } from '../shadcn-ui/skeleton';
import IconMapping from '../ui/icon-mapping';
import RenderLoopChildren from '../ui/render-loop-chilren';
import TextTitle from './text-title';

type LeadActionPanelProps = {
  icon?: string;
  title?: string;
  textBadge?: string;
  description?: string;
  estimatedTime?: string;
  onClickAction?: () => void;
  actionText?: string;
  colorBadge?: string;
  iconBackgroundColor?: string;
  tags?: string[];
  actionType?: ACTION_INSIGHTS;
  isSkeleton?: boolean;
} & Pick<BadgeUrgentProps, 'isPulse'>;

const objectActionType: Record<
  ACTION_INSIGHTS,
  { gradient: string; color: string; bgcolor: string; border: string }
> = {
  [ACTION_INSIGHTS.ANALYTICS_SOURCE_LEADS]: {
    gradient: 'from-green-500 to-green-600',
    bgcolor: 'bg-green-500',
    color: 'green',
    border: 'border-green-200 hover:border-green-300',
  },
  [ACTION_INSIGHTS.SEND_MAIL_CUSTOMERS]: {
    gradient: 'from-orange-500 to-orange-600',
    bgcolor: 'bg-orange-500',
    color: 'orange',
    border: 'border-orange-200 hover:border-orange-300',
  },
  [ACTION_INSIGHTS.VIEW_HOT_LEADS]: {
    gradient: 'from-red-500 to-red-600',
    bgcolor: 'bg-red-500',
    color: 'red',
    border: 'border-red-200 hover:border-red-300',
  },

  [ACTION_INSIGHTS.VIEW_OVERDUE_TASKS]: {
    gradient: 'from-blue-500 to-blue-600',
    bgcolor: 'bg-blue-500',
    color: 'blue',
    border: 'border-blue-200 hover:border-blue-300',
  },

  [ACTION_INSIGHTS.VIEW_SALE_REPORT]: {
    gradient: 'from-cyan-500 to-cyan-600',
    bgcolor: 'bg-cyan-500',
    color: 'cyan',
    border: 'border-cyan-200 hover:border-cyan-300',
  },
};
const LeadActionPanel: FC<LeadActionPanelProps> = ({
  title,
  textBadge,
  description,
  estimatedTime,
  onClickAction,
  isPulse,
  actionText = 'Bắt đầu gọi',
  icon,
  tags,
  actionType = ACTION_INSIGHTS.ANALYTICS_SOURCE_LEADS,
  isSkeleton,
}) => {
  const { gradient, color, bgcolor, border }
    = objectActionType[actionType] ?? {};

  return (
    <div
      className={cn(
        'bg-white border rounded-xl p-4 transition-all duration-200 group',
        !isSkeleton && border,
        !isSkeleton && 'hover:shadow-lg',
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {!isSkeleton && (
            <>
              <div
                className={cn(
                  'w-12 h-12 bg-gradient-to-r rounded-full flex items-center justify-center shadow-md',
                  gradient,
                )}
              >
                <IconMapping icon={icon as any} size={24} className="text-white" />
              </div>
              <div className="flex justify-center mt-1">
                <div
                  className={cn('w-2 h-2 rounded-full animate-pulse', bgcolor)}
                >
                </div>
              </div>
            </>
          )}

          {isSkeleton && (
            <Skeleton
              className="w-12 h-12 rounded-full"
            />
          )}

        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {!isSkeleton && (
              <>
                <TextTitle headingLevel="h3" className="text-sm">
                  {title}
                </TextTitle>
                <BadgeUrgent color={color as any} isPulse={isPulse} disableHover>
                  {textBadge}
                </BadgeUrgent>
              </>
            )}

            {isSkeleton && (
              <>
                <Skeleton className="w-3/12 h-5" />
                <Skeleton className="h-5 w-20 rounded-lg" />
              </>
            )}
          </div>

          {!isSkeleton && description && (
            <p className="text-sm text-gray-600 mb-3">{description}</p>
          )}

          {isSkeleton && <Skeleton className="h-4 w-3/4 mb-3" />}

          <div className="flex items-center gap-3 mb-3">
            <RenderLoopChildren
              loop={3}
              loading={!!isSkeleton}
              renderLoading={<Skeleton className="h-5 w-14 rounded-md" />}
            >
              {tags?.map((tag) => {
                return (
                  <BadgeUrgent
                    key={tag}
                    variant="solid"
                    opacity={20}
                    color={randomColorArr() as any}
                    disableHover
                  >
                    {tag}
                  </BadgeUrgent>
                );
              })}
            </RenderLoopChildren>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500 flex items-center gap-1 flex-wrap">
              {(isSkeleton || estimatedTime) && (
                <>
                  Thời gian dự kiến:
                  {' '}
                  {!isSkeleton && <span className="font-medium">{estimatedTime}</span>}
                  {isSkeleton && <Skeleton className="h-3 w-16" />}
                </>
              )}
            </div>

            {!isSkeleton && (
              <ButtonCustom
                onClick={onClickAction}
                color={color as any}
                endIcon="IconChevronRight"
              >
                {actionText}
              </ButtonCustom>
            )}

            {isSkeleton && <Skeleton className="h-9 w-24" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadActionPanel;
