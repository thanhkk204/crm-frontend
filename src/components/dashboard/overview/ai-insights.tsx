'use client';
import LeadActionPanel from '@/components/design/lead-action-panel';
import TextWithIcon from '@/components/design/text-with-icon';
import ModalConversionAnalysis from '@/components/modal/leads/modal-conversion-analysis';
import ModalPriorityLeads from '@/components/modal/leads/modal-priority-leads';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import { dynamicPaths } from '@/configs/dynamic-paths';
import {
  useGetAiInsightsQuery,
  useGetSmartInsightsQuery,
} from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { ACTION_INSIGHTS } from '@/types/ai';
import { formatReplaceKey, removeLanguagePathName } from '@/utils/join-url';
import { useRouter } from 'next/navigation';

const AiInsights = () => {
  const router = useRouter();
  const { data: smartInsightsData, loading: isLoadingSmart }
    = useGetSmartInsightsQuery();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const {
    isOpen: isOpenAnalysis,
    onClose: onCloseAnalysis,
    onOpen: onOpenAnalysis,
  } = useDisclosure();
  const { data } = useGetAiInsightsQuery();
  return (
    <div className="mt-8 space-y-3">
      <div className="flex items-center gap-2">
        <TextWithIcon
          title="Gợi ý từ AI"
          icon="IconBrain"
          classNameTitle="text-lg bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent font-semibold"
          classNameIcon="p-2 bg-gradient-to-r from-purple-600 to-indigo-600"
          iconProps={{ className: 'w-6 h-6 text-white animate-pulse' }}
        />
        <div className="inline-flex items-center rounded-full border px-3 py-1 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ml-3 text-xs bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-300 shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
          Live AI
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {data?.getAIInsights?.cards?.map((card) => {
          const actionType = card?.actionType;
          return (
            <LeadActionPanel
              key={card?.id}
              title={card?.title}
              textBadge={card?.priority}
              description={card?.description}
              estimatedTime={card?.estimatedDuration}
              actionText={card?.action ?? ''}
              onClickAction={() => {
                if (actionType === ACTION_INSIGHTS.VIEW_HOT_LEADS) {
                  onOpen();
                } else if (
                  actionType === ACTION_INSIGHTS.ANALYTICS_SOURCE_LEADS
                ) {
                  onOpenAnalysis();
                } else if (actionType === ACTION_INSIGHTS.VIEW_OVERDUE_TASKS) {
                  router.push(removeLanguagePathName(formatReplaceKey(dynamicPaths.workTab, 'list')));
                }
              }}
              icon={card?.icon}
              colorBadge={card?.priorityBackgroundColor}
              iconBackgroundColor={card?.iconBackgroundColor}
              tags={card?.metadata?.tags}
              actionType={card?.actionType as any}
            />
          );
        })}
      </div>

      {/* Insights thông minh */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 text-purple-600 mr-2"
            >
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
            </svg>
            <h5 className="text-sm font-semibold text-purple-900">
              Insight thông minh
            </h5>
          </div>
          {!isLoadingSmart && (
            <p className="text-sm text-purple-700">
              {smartInsightsData?.getAIInsights?.smartInsights
                ?.channelInsight ?? ''}
            </p>
          )}
          {isLoadingSmart && <Skeleton className="h-5 w-[90%]" />}
        </div>
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-4">
          <div className="flex items-center mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 text-cyan-600 mr-2"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            <h5 className="text-sm font-semibold text-cyan-900">
              Hiệu suất team
            </h5>
          </div>
          {!isLoadingSmart && (
            <p className="text-sm text-cyan-700">
              {smartInsightsData?.getAIInsights?.smartInsights?.teamInsight
                ?? ''}
            </p>
          )}
          {isLoadingSmart && <Skeleton className="h-5 w-[90%]" />}
        </div>
      </div>

      <ModalPriorityLeads open={isOpen} onClose={onClose} />

      <ModalConversionAnalysis
        open={isOpenAnalysis}
        onClose={onCloseAnalysis}
      />
    </div>
  );
};

export default AiInsights;
