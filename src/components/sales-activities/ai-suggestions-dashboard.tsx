'use client';

import { CustomersIcon, IconIllustrationCalendarEvent, IconIllustrationStar, ReportIcon } from '@/components/icons';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { TabItem, Tabs } from '@/components/ui/tabs';
import React, { useState } from 'react';
import { LuRefreshCw } from 'react-icons/lu';
import AIChatTab from './ai-chat-tab';
import StatCard from './stat-card';
import SuggestionDetailCard from './suggestion-detail-card';

type StatCardData = {
  title: string;
  value: string;
  percentage: number;
  previousValue: string;
  icon: React.ReactNode;
  baseColor: 'blue' | 'green' | 'red' | 'purple' | 'gray' | 'yellow';
};

const AISuggestionsDashboard = () => {
  const [activeTab, setActiveTab] = useState('aiSuggestions');

  const statCardsData: StatCardData[] = [
    {
      title: 'Tổng gợi ý',
      value: '11',
      percentage: 0,
      previousValue: '0',
      icon: <CustomersIcon size={16} />,
      baseColor: 'gray',
    },
    {
      title: 'Ưu tiên cao',
      value: '7',
      percentage: 0,
      previousValue: '0',
      icon: <IconIllustrationCalendarEvent size={16} />,
      baseColor: 'red',
    },
    {
      title: 'Cơ hội',
      value: '7',
      percentage: 0,
      previousValue: '0',
      icon: <IconIllustrationStar size={16} />,
      baseColor: 'green',
    },
    {
      title: 'Chưa đọc',
      value: '11',
      percentage: 0,
      previousValue: '0',
      icon: <ReportIcon size={16} />,
      baseColor: 'yellow',
    },
  ];

  const suggestionsData = [
    {
      id: '1',
      name: 'Lê Văn C',
      priority: 'Cao',
      value: '80M VND',
      daysUncontacted: 532,
      reason: 'Lead có giá trị cao cần được ưu tiên follow-up để tránh mất cơ hội',
      actions: [
        'Gọi điện trực tiếp trong 24h',
        'Gửi email cá nhân hóa với proposal chi tiết',
        'Lên lịch demo sản phẩm',
        'Kết nối qua LinkedIn',
      ],
      percentage: 85,
    },
    {
      id: '2',
      name: 'Ngô Thị F',
      priority: 'Cao',
      value: '85M VND',
      daysUncontacted: 531,
      reason: 'Lead có giá trị cao cần được ưu tiên follow-up để tránh mất cơ hội',
      actions: [
        'Gọi điện trực tiếp trong 24h',
        'Gửi email cá nhân hóa với proposal chi tiết',
        'Lên lịch demo sản phẩm',
        'Kết nối qua LinkedIn',
      ],
      percentage: 85,
    },
  ];

  return (
    <div className="mt-6">
      <div className="p-4 bg-purple-50 rounded-lg shadow-sm border border-purple-200 flex items-center gap-4">
        <IconIllustrationStar size={24} className="text-purple-600" />
        <div>
          <h2 className="text-lg font-bold text-purple-800">AI Gợi ý thông minh</h2>
          <p className="text-gray-600 text-sm">AI phân tích dữ liệu leads và deals để đưa ra những gợi ý hành động tối ưu cho đội sales của bạn.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {statCardsData.map((card, index) => (
          <StatCard
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            previousValue={card.previousValue}
            icon={card.icon}
            baseColor={card.baseColor}
            isHighlighted={false} // Không highlight mặc định
          />
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center">
        <Tabs>
          <TabItem active={activeTab === 'aiSuggestions'} onClick={() => setActiveTab('aiSuggestions')}>
            <div className="flex items-center gap-2">
              <span>Gợi ý AI (11)</span>
            </div>
          </TabItem>
          <TabItem active={activeTab === 'chatWithAI'} onClick={() => setActiveTab('chatWithAI')}>
            <div className="flex items-center gap-2">
              <span>Chat với AI</span>
            </div>
          </TabItem>
        </Tabs>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <LuRefreshCw size={16} />
            Cập nhật gợi ý
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Tất cả độ ưu tiên</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Ưu tiên cao</DropdownMenuItem>
              <DropdownMenuItem>Ưu tiên trung bình</DropdownMenuItem>
              <DropdownMenuItem>Ưu tiên thấp</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Tất cả danh mục</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Follow-up</DropdownMenuItem>
              <DropdownMenuItem>Cơ hội</DropdownMenuItem>
              <DropdownMenuItem>Chưa đọc</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {activeTab === 'aiSuggestions' && (
          <>
            {suggestionsData.map(suggestion => (
              <SuggestionDetailCard key={suggestion.id} suggestion={suggestion} />
            ))}
          </>
        )}
        {activeTab === 'chatWithAI' && (
          <AIChatTab />
        )}
      </div>
    </div>
  );
};

export default AISuggestionsDashboard;
