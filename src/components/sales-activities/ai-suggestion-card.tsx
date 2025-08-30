import type { FC, ReactNode } from 'react';

type AiSuggestionCardProps = {
  children: ReactNode;
};

const AiSuggestionCard: FC<AiSuggestionCardProps> = ({ children }) => {
  return (
    <div className="p-6 bg-purple-50 rounded-lg shadow-sm border border-purple-500">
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
    </div>
  );
};

export default AiSuggestionCard;
