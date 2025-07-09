'use client';

import type { FC } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { MessageSquare } from 'lucide-react';

const AIChatTab: FC = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col items-center justify-center min-h-[400px]">
      <MessageSquare size={64} className="text-gray-300" />
      <h3 className="text-xl font-semibold text-gray-700 mt-4">Hỏi AI về sales</h3>
      <p className="text-gray-500 mt-2">Ví dụ: "Lead nào tôi nên ưu tiên?"</p>
      <div className="w-full max-w-md flex gap-2 mt-8">
        <Input placeholder="Hỏi AI về sales..." className="flex-1" />
        <Button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-send"
          >
            <path d="m22 2-7 20-4-9-9-4 20-7Z" />
            <path d="M15 7l-6 6" />
          </svg>
        </Button>
      </div>
    </div>
  );
};

export default AIChatTab;
