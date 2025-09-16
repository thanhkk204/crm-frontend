'use client';

import { IoMdClose } from 'react-icons/io';
import TextWithIcon from '@/components/design/text-with-icon';
import { Badge } from '@/components/shadcn-ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { pageIndexType } from '@/constants/ai-suggestion';
import { useAiSuggestion } from '@/contexts/ai-suggestion-provider';
import { AISuggestionCard } from '../ai-suggestion-card';

type AISuggestion = {
  type: 'high' | 'medium' | 'low';
  title: string;
  customers: Array<{
    name: string;
    days: number;
    isLink?: boolean;
  }>;
};

type AISuggestionsSectionProps = {
  aiSuggestions: AISuggestion[];
};

export const AISuggestionsSection = ({
  aiSuggestions,
}: AISuggestionsSectionProps) => {
  const { isCustomerOpen, hide } = useAiSuggestion();

  if (!isCustomerOpen) {
    return null;
  }
  return (
    <div className="mb-6 sm:mb-8 relative">
      {/* Nút ẩn */}
      <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">
        <button
          type="button"
          onClick={() => hide(pageIndexType.customer)}
          className="p-1.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors text-white"
          aria-label="Ẩn gợi ý AI"
        >
          <IoMdClose size={16} />
        </button>
      </div>
      <Card className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-blue-200 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3">
            <TextWithIcon
              icon="IconBolt"
              classNameIcon="p-3 bg-gradient-to-r from-blue-600 to-purple-600 p-3 text-white"
              rounded="xl"
              title="Gợi ý AI - Cần hành động ngay"
              classNameTitle="text-base font-medium"
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {aiSuggestions.map((suggestion, index) => {
              const key = `ai-${index}`;
              return (
                <AISuggestionCard
                  key={key}
                  {...suggestion}
                  className="animate-fade-in"
                />
              );
            })}
          </div>
        </CardContent>
        <CardFooter className="border-t p-6 flex items-center gap-3">
          <Badge className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full hover:bg-red-200 transition-colors">
            📞 Gọi khách hàng rủi ro cao (4)
          </Badge>

          <Badge className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full hover:bg-yellow-200 transition-colors">
            ✉️ Email theo dõi (6)
          </Badge>

          <Badge className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full hover:bg-green-200 transition-colors">
            🎯 Tạo chiến dịch upsell (7)
          </Badge>

          <Badge className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full hover:bg-purple-200 transition-colors">
            📊 Báo cáo chi tiết
          </Badge>
        </CardFooter>
      </Card>
    </div>
  );
};
