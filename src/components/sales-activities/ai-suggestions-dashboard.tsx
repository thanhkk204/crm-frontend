'use client';

import React, { useState } from 'react';
import { LuRefreshCw } from 'react-icons/lu';
import {
  CustomersIcon,
  IconIllustrationCalendarEvent,
  IconIllustrationStar,
  ReportIcon,
} from '@/components/icons';
import { Button } from '@/components/shadcn-ui/button';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { optionsAiSuggestions, optionsAiSuggestionType } from '@/configs/options/lead';
import { AiSuggestionTypeEnum, useAiSuggestionsQuery } from '@/generated/graphql';
import { useScrollTable } from '@/hooks/client/use-scroll-table';
import EmtyCard from '../core-ui/emty-card';
import { SelectField } from '../custom-fields/select-field';
import { ScrollArea } from '../shadcn-ui/scroll-area';
import RenderLoopChildren from '../ui/render-loop-chilren';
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
  const {
    result:
    dataAiSuggestions,
    loading: loadingSuggest,
    handleScrollBottom,
    handleRefetch,
    configSearch,
    handleFilter,
  } = useScrollTable({
    callApi: useAiSuggestionsQuery,
    selector: '.suggestion > div',
    initVariables: {
      filter: {
        type: {
          eq: AiSuggestionTypeEnum.LEAD,
        },
      },
      first: 10,
    },
  });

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

  return (
    <div>
      <div className="p-4 bg-purple-50 rounded-lg shadow-sm border border-purple-200 flex items-center gap-4">
        <IconIllustrationStar size={24} className="text-purple-600" />
        <div>
          <h2 className="text-lg font-bold text-purple-800">
            AI Gợi ý thông minh
          </h2>
          <p className="text-gray-600 text-sm">
            AI phân tích dữ liệu leads và deals để đưa ra những gợi ý hành động
            tối ưu cho đội sales của bạn.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {statCardsData.map((card, index) => (
          <StatCard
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
          <TabItem
            active={activeTab === 'aiSuggestions'}
            onClick={() => setActiveTab('aiSuggestions')}
          >
            <div className="flex items-center gap-2">
              <span>Gợi ý AI (11)</span>
            </div>
          </TabItem>
          <TabItem
            active={activeTab === 'chatWithAI'}
            onClick={() => setActiveTab('chatWithAI')}
          >
            <div className="flex items-center gap-2">
              <span>Chat với AI</span>
            </div>
          </TabItem>
        </Tabs>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="flex items-center flex-wrap gap-2"
            onClick={handleRefetch}
          >
            <LuRefreshCw size={16} />
            Cập nhật gợi ý
          </Button>
          <SelectField
            selected={configSearch?.priority}
            options={optionsAiSuggestions}
            placeholder="Tất cả độ ưu tiên"
            classWapper="w-[200px]"
            onChangeSelected={(selected) => {
              handleFilter({
                key: 'priority',
                value: selected,
                operation: 'in',
              });
            }}
          />

          <SelectField
            classWapper="w-[200px]"
            selected={configSearch?.suggestionType}
            options={optionsAiSuggestionType}
            placeholder="Tất cả danh mục"
            onChangeSelected={(selected) => {
              handleFilter({
                key: 'suggestionType',
                value: selected,
                operation: 'in',
              });
            }}
            isMulti
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {activeTab === 'aiSuggestions' && (
          <ScrollArea
            className="[&>div]:max-h-[715px] suggestion"
            onScroll={handleScrollBottom as any}
          >
            <div className="space-y-3">
              {dataAiSuggestions?.map(({ node: suggestion }: any, index: number) => {
                const key = `${suggestion}${index}`;
                return (
                  <SuggestionDetailCard
                    key={key}
                    name={suggestion?.title ?? ''}
                    priority={suggestion?.priority ?? ''}
                    description={suggestion?.description ?? ''}
                    reasoning={suggestion?.actionParameters?.reasoning ?? ''}
                    actions={suggestion?.actionParameters?.suggestedActions ?? []}
                    percentage={(suggestion?.confidenceScore ?? 0) * 100}
                  />
                );
              })}
              <RenderLoopChildren
                loop={3}
                loading={loadingSuggest}
                renderLoading={<SuggestionDetailCard isSkeleton />}
              >
                <></>
              </RenderLoopChildren>

              {(dataAiSuggestions)?.length <= 0 && !loadingSuggest && (
                <EmtyCard className="bg-white border shadow-sm" />
              )}
            </div>
          </ScrollArea>
        )}
        {activeTab === 'chatWithAI' && <AIChatTab />}
      </div>
    </div>
  );
};

export default AISuggestionsDashboard;
