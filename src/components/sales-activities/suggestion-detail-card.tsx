'use client';
import type { FC } from 'react';
import { IconIllustrationStar } from '@/components/icons';
import { Button } from '@/components/shadcn-ui/button';
import { optionsAiSuggestions } from '@/configs/options/lead';
import { cn } from '@/utils/cn';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { useMemo } from 'react';
import BadgeUrgent from '../core-ui/badge-urgent';
import { Skeleton } from '../shadcn-ui/skeleton';
import RenderLoopChildren from '../ui/render-loop-chilren';
import CardIcon from './card-icon';

type SuggestionDetailCardProps = {
  id?: string;
  name?: string;
  priority?: string;
  description?: string;
  reasoning?: string;
  actions?: string[];
  percentage?: number;
  isSkeleton?: boolean;
};

const SuggestionDetailCard: FC<SuggestionDetailCardProps> = ({
  name,
  priority,
  description,
  reasoning,
  actions,
  percentage,
  isSkeleton,
}) => {
  const currentPriority = useMemo(() => optionsAiSuggestions?.find(item => item?.value === priority), [priority]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3 w-3/4">
          <CardIcon
            icon={<IconIllustrationStar size={16} />}
            color="bg-green-100 text-green-600"
          />
          <div className={cn('w-full', isSkeleton && 'space-y-[2px]')}>
            <div className="flex items-center gap-2">
              {!isSkeleton && (
                <>
                  <h3 className="text-base font-semibold truncate">
                    {name}
                  </h3>

                  {currentPriority && (
                    <BadgeUrgent
                      borderOpacity={30}
                      className="rounded w-fit"
                      color={currentPriority?.color as any}
                      disableHover
                    >
                      {currentPriority?.label}
                    </BadgeUrgent>
                  )}
                </>
              )}

              {isSkeleton && (
                <>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-6 w-14" />
                </>
              )}
            </div>

            {!isSkeleton && (
              <p className="text-gray-500 text-sm">
                {description}
              </p>
            )}

            {isSkeleton && <Skeleton className="h-5 w-full" />}
          </div>
        </div>
        <div className="text-gray-600 text-sm font-semibold">
          {!isSkeleton ? percentage ?? 0 : 0}
          %
        </div>
      </div>

      <div className="mt-4">
        <p className="font-semibold text-gray-700">Lý do:</p>
        {!isSkeleton && <p className="text-gray-600 mt-1">{reasoning ?? 'Không có lý do'}</p>}
        {isSkeleton && <Skeleton className="h-4 w-2/5" />}
      </div>

      <div className="mt-4">
        <p className="font-semibold text-gray-700">Hành động gợi ý:</p>
        <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
          <RenderLoopChildren
            loop={3}
            loading={!!isSkeleton}
            renderLoading={<Skeleton className="h-3 w-1/3" />}
          >
            {actions?.map((action, index) => (
              <li key={index}>{action}</li>
            ))}
          </RenderLoopChildren>
        </ul>

      </div>

      <div className="mt-6 flex justify-between items-center">
        <div className="flex gap-2">
          <Button
            disabled={isSkeleton}
          >
            Thực hiện ngay
          </Button>
          <Button
            disabled={isSkeleton}
            variant="outline"
          >
            Bỏ qua
          </Button>
        </div>
        <div className={cn('flex items-center gap-4 text-gray-400', isSkeleton && 'pointer-events-none')}>
          <ThumbsUp size={20} className="cursor-pointer hover:text-blue-500" />
          <ThumbsDown size={20} className="cursor-pointer hover:text-red-500" />
        </div>
      </div>
    </div>
  );
};

export default SuggestionDetailCard;
