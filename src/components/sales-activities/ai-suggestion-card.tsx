import type { FC, ReactNode } from 'react';
import { IoMdClose } from 'react-icons/io';
import { pageIndexType } from '@/constants/ai-suggestion';
import { useAiSuggestion } from '@/contexts/ai-suggestion-provider';

type AiSuggestionCardProps = {
  children: ReactNode;
};

const AiSuggestionCard: FC<AiSuggestionCardProps> = ({ children }) => {
  const { isSaleActivityOpen, hide } = useAiSuggestion();

  if (!isSaleActivityOpen) {
    return null;
  }
  return (
    <div className="p-6 bg-purple-50 rounded-lg shadow-sm border border-purple-500 relative">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-bold">Gợi ý từ AI</h2>
          <p className="text-gray-500">
            Phân tích thông minh cho chăm sóc leads
          </p>
        </div>
        <button
          type="button"
          className="px-3 py-1 text-sm font-semibold text-purple-600 bg-white border border-purple-200 rounded-full"
        >
          ✨ Smart
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{children}</div>
      {/* Nút ẩn */}
      <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">
        <button
          type="button"
          onClick={() => hide(pageIndexType.saleActivity)}
          className="p-1.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors text-white"
          aria-label="Ẩn gợi ý AI"
        >
          <IoMdClose size={16} />
        </button>
      </div>
    </div>
  );
};

export default AiSuggestionCard;
