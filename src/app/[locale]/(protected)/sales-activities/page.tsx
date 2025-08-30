'use client';
/* eslint-disable react/no-array-index-key */
import {
  CustomersIcon,
  HelphoneIcon,
  IconIllustrationCalendarEvent,
  IconIllustrationMail,
  IconIllustrationPhone,
  ReportIcon,
} from '@/components/icons';
import AiSuggestionCard from '@/components/sales-activities/ai-suggestion-card';
import InfoCard from '@/components/sales-activities/info-card';
import MainTabs from '@/components/sales-activities/main-tabs';
import SalesActivitiesHeader from '@/components/sales-activities/sales-activities-header';
import StatCard from '@/components/sales-activities/stat-card';
import SuggestionItem from '@/components/sales-activities/suggestion-item';
import { useGetLeadOverviewStatsQuery } from '@/generated/graphql';
import { useMemo, useState } from 'react';
import { MdAttachMoney } from 'react-icons/md';
import { toast } from 'sonner';

const SalesActivities = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('leads');
  const { data: dataLeadOverview } = useGetLeadOverviewStatsQuery();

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

  const highPriorityLeads = [
    'Nguyễn Văn A (Enterprise) - Chưa liên hệ 3 ngày',
    'Công ty XYZ (Hot lead) - Cần gọi lại hôm nay',
    'Trần Thị B - Lead từ Zalo OA, quan tâm cao',
  ];

  const optimalActions = [
    {
      text: 'Gọi điện cho 5 leads "Đã liên hệ" trong khung 9-11h',
      icon: <IconIllustrationPhone size={20} />,
    },
    {
      text: 'Gửi email follow-up cho 8 leads đã báo giá',
      icon: <IconIllustrationMail size={20} />,
    },
    {
      text: 'Lên lịch demo cho 3 leads "Đã xác định"',
      icon: <IconIllustrationCalendarEvent size={20} />,
    },
  ];

  const improvementSuggestions = [
    {
      text: 'Tỷ lệ chuyển đổi từ "Báo giá" sang "Đàm phán" thấp (40%)',
      icon: <ReportIcon size={20} />,
    },
    {
      text: 'Phân bổ lại 4 leads cho nhân viên ít việc hơn',
      icon: <CustomersIcon size={20} />,
    },
    {
      text: 'Thời gian phản hồi trung bình: 6h (nên < 2h)',
      icon: <IconIllustrationCalendarEvent size={20} />,
    },
  ];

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
        >
          {highPriorityLeads.map((lead, index) => (
            <SuggestionItem
              key={index}
              icon={<span className="text-red-500">!</span>}
              iconBgColor="bg-red-100"
            >
              {lead}
            </SuggestionItem>
          ))}
        </InfoCard>
        <InfoCard
          title="Hành động tối ưu"
          titleClassName="text-green-800"
          bgColor="bg-green-50"
          borderColor="border-green-100"
        >
          {optimalActions.map((action, index) => (
            <SuggestionItem
              key={index}
              icon={action.icon}
              iconBgColor="bg-green-100"
            >
              {action.text}
            </SuggestionItem>
          ))}
        </InfoCard>
        <InfoCard
          title="Cải thiện hiệu quả"
          titleClassName="text-blue-800"
          bgColor="bg-blue-50"
          borderColor="border-blue-100"
        >
          {improvementSuggestions.map((suggestion, index) => (
            <SuggestionItem
              key={index}
              icon={suggestion.icon}
              iconBgColor="bg-blue-100"
            >
              {suggestion.text}
            </SuggestionItem>
          ))}
        </InfoCard>
      </AiSuggestionCard>
      <MainTabs activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default SalesActivities;
