/* eslint-disable react/no-array-index-key */
'use client';

import type { FC } from 'react';
import { IconIllustrationStar } from '@/components/icons';
import { Button } from '@/components/shadcn-ui/button';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import CardIcon from './card-icon';

type Suggestion = {
  id: string;
  name: string;
  priority: string;
  value: string;
  daysUncontacted: number;
  reason: string;
  actions: string[];
  percentage: number;
};

type SuggestionDetailCardProps = {
  suggestion: Suggestion;
};

const SuggestionDetailCard: FC<SuggestionDetailCardProps> = ({
  suggestion,
}) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <CardIcon
            icon={<IconIllustrationStar size={16} />}
            color="bg-green-100 text-green-600"
          />
          <div>
            <h3 className="text-lg font-semibold">
              Follow-up khẩn:
              {' '}
              {suggestion.name}
              {' '}
              <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                {suggestion.priority}
              </span>
            </h3>
            <p className="text-gray-500 text-sm">
              Lead có giá trị cao (
              {suggestion.value}
              ) chưa được liên hệ trong
              {' '}
              {suggestion.daysUncontacted}
              {' '}
              ngày
            </p>
          </div>
        </div>
        <div className="text-gray-600 text-sm font-semibold">
          {suggestion.percentage}
          %
        </div>
      </div>

      <div className="mt-4">
        <p className="font-semibold text-gray-700">Lý do:</p>
        <p className="text-gray-600 mt-1">{suggestion.reason}</p>
      </div>

      <div className="mt-4">
        <p className="font-semibold text-gray-700">Hành động gợi ý:</p>
        <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
          {suggestion.actions.map((action, index) => (
            <li key={index}>{action}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex justify-between items-center">
        <div className="flex gap-2">
          <Button>Thực hiện ngay</Button>
          <Button variant="outline">Bỏ qua</Button>
        </div>
        <div className="flex items-center gap-4 text-gray-400">
          <ThumbsUp size={20} className="cursor-pointer hover:text-blue-500" />
          <ThumbsDown size={20} className="cursor-pointer hover:text-red-500" />
        </div>
      </div>
    </div>
  );
};

export default SuggestionDetailCard;
