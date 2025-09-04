'use client';
import {
  CustomersIcon,
  HelphoneIcon,
  ReportIcon,
} from '@/components/icons';
import AiSuggestionCard from '@/components/sales-activities/ai-suggestion-card';
import InfoCard from '@/components/sales-activities/info-card';
import MainTabs from '@/components/sales-activities/main-tabs';
import SalesActivitiesHeader from '@/components/sales-activities/sales-activities-header';
import StatCard from '@/components/sales-activities/stat-card';
import SuggestionItem from '@/components/sales-activities/suggestion-item';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import RenderLoopChildren from '@/components/ui/render-loop-chilren';
import { useGetComprehensiveInsightsQuery, useGetLeadOverviewStatsQuery } from '@/generated/graphql';
import { cn } from '@/utils/cn';
import { useMemo, useState } from 'react';
import { MdAttachMoney } from 'react-icons/md';
import { toast } from 'sonner';

const SalesActivities = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('leads');
  const { data: dataLeadOverview } = useGetLeadOverviewStatsQuery();
  const { data: dataComprehensiveInsights, loading: loadingCompre } = useGetComprehensiveInsightsQuery();
  const currentComprehensiveInsights = dataComprehensiveInsights?.getComprehensiveInsights;

  const stats = useMemo(() => {
    const currentData = dataLeadOverview?.getLeadOverviewStats;
    return [
      {
        title: 'Tổng Leads',
        value: (currentData?.totalLead?.cuurentValue ?? 0)?.toString(),
        percentage: currentData?.totalLead?.percentChange ?? 0,
        previousValue: (currentData?.totalLead?.prevValue ?? 0)?.toString(),
        icon: <CustomersIcon size={20} />,
        baseColor: 'blue' as const,
      },
      {
        title: 'Tỷ Lệ Chuyển Đổi',
        value: (currentData?.conversionRate?.cuurentValue ?? 0)?.toString(),
        percentage: currentData?.conversionRate?.percentChange ?? 0,
        previousValue: (
          currentData?.conversionRate?.prevValue ?? 0
        )?.toString(),
        icon: <ReportIcon size={20} />,
        baseColor: 'green' as const,
      },
      {
        title: 'Gợi ý AI',
        value: (currentData?.ai?.cuurentValue ?? 0)?.toString(),
        percentage: currentData?.ai?.percentChange ?? 0,
        previousValue: (currentData?.ai?.prevValue ?? 0)?.toString(),
        icon: <HelphoneIcon size={20} />,
        baseColor: 'yellow' as const,
      },
      {
        title: 'Tổng Giá Trị Dự Kiến',
        value: (currentData?.expectedValue?.cuurentValue ?? 0)?.toString(),
        percentage: currentData?.expectedValue?.percentChange ?? 0,
        previousValue: (currentData?.expectedValue?.prevValue ?? 0)?.toString(),
        icon: <MdAttachMoney size={20} />,
        baseColor: 'purple' as const,
      },
    ];
  }, [dataLeadOverview]);

  const handleCardClick = (cardTitle: string) => {
    setSelectedCard(cardTitle);

    // Hiển thị toast với thông tin card
    const cardInfo = stats.find(stat => stat.title === cardTitle);
    if (cardInfo) {
      if (cardTitle === 'Gợi ý AI') {
        setActiveTab('ai');
        toast.success(`Đang hiển thị ${cardInfo.value} gợi ý AI`);
      } else {
        setActiveTab('leads');
        if (cardTitle === 'Tổng Leads') {
          toast.success(
            `Đang hiển thị chi tiết ${cardInfo.value} leads trong Pipeline`,
          );
        } else if (cardTitle === 'Tỷ Lệ Chuyển Đổi') {
          toast.success(
            `Đang hiển thị chi tiết tỷ lệ chuyển đổi ${cardInfo.value}`,
          );
        } else if (cardTitle === 'Tổng Giá Trị Dự Kiến') {
          toast.success(
            `Đang hiển thị chi tiết giá trị dự kiến ${cardInfo.value}`,
          );
        }
      }
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <SalesActivitiesHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            {...stat}
            isHighlighted={selectedCard === stat.title}
            onClick={() => handleCardClick(stat.title)}
          />
        ))}
      </div>
      <AiSuggestionCard>
        <InfoCard
          title="Leads ưu tiên cao"
          titleClassName="text-red-800"
          bgColor="bg-red-50"
          borderColor="border-red-100"
          classNameContent={cn(loadingCompre && 'space-y-1')}
        >
          <RenderLoopChildren
            loading={loadingCompre}
            loop={3}
            renderLoading={(
              <Skeleton
                className="h-4 w-full"
              />
            )}
          >
            {currentComprehensiveInsights?.highPriorityLeads?.map((lead) => {
              const label = lead?.label;
              const lastContactTime = lead?.lastContactTime;
              return (
                <SuggestionItem
                  key={lead?.id}
                  icon={<span className="text-red-500">!</span>}
                  iconBgColor="bg-red-100"
                >
                  <span className="text-sm">
                    {lead?.name ?? ''}
                    {' '}
                    {label ? `(${label})` : ''}
                    {lastContactTime ? ` - ${lastContactTime}` : ''}
                  </span>
                </SuggestionItem>
              );
            })}
          </RenderLoopChildren>

        </InfoCard>
        <InfoCard
          title="Hành động tối ưu"
          titleClassName="text-green-800"
          bgColor="bg-green-50"
          borderColor="border-green-100"
          classNameContent={cn(loadingCompre && 'space-y-1')}
        >
          <RenderLoopChildren
            loading={loadingCompre}
            loop={3}
            renderLoading={(
              <Skeleton
                className="h-4 w-full"
              />
            )}
          >
            {currentComprehensiveInsights?.optimalActions?.map((action, index) => {
              const content = `${action?.description ?? ''} ${action?.timeframe ?? ''}`?.trim();
              return (
                <SuggestionItem
                  key={index}
                  icon={action?.icon}
                  iconBgColor="bg-green-100"
                >
                  <span
                    className="text-sm truncate"
                    title={content}
                  >
                    {content}
                  </span>
                </SuggestionItem>
              );
            })}
          </RenderLoopChildren>
        </InfoCard>
        <InfoCard
          title="Cải thiện hiệu quả"
          titleClassName="text-blue-800"
          bgColor="bg-blue-50"
          borderColor="border-blue-100"
          classNameContent={cn(loadingCompre && 'space-y-1')}
        >
          <RenderLoopChildren
            loading={loadingCompre}
            loop={3}
            renderLoading={(
              <Skeleton
                className="h-4 w-full"
              />
            )}
          >
            {currentComprehensiveInsights?.performanceInsights?.map((suggestion, index) => (
              <SuggestionItem
                key={index}
                icon={suggestion.icon}
                iconBgColor="bg-blue-100"
              >
                <span className="text-sm">{suggestion?.description}</span>
              </SuggestionItem>
            ))}
          </RenderLoopChildren>
        </InfoCard>
      </AiSuggestionCard>
      <MainTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default SalesActivities;
