'use client';

import { Send } from 'lucide-react';
import { Button } from './ui/button';

type OrderMessagesTabProps = {
  orderDetails: any;
  newMessage: string;
  onNewMessageChange: (value: string) => void;
  onSendMessage: () => void;
};

export const OrderMessagesTab = ({
  orderDetails,
  newMessage,
  onNewMessageChange,
  onSendMessage,
}: OrderMessagesTabProps) => {
  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">
          Tin nhắn Zalo/Facebook
        </h3>
      </div>

      {/* Send Message */}
      <div className="border border-gray-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <textarea
            value={newMessage}
            onChange={e => onNewMessageChange(e.target.value)}
            placeholder="Nhập tin nhắn gửi cho khách hàng..."
            rows={3}
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
          />
          <Button
            onClick={onSendMessage}
            disabled={!newMessage.trim()}
            size="sm"
            className="bg-green-600 hover:bg-green-700 flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Gửi</span>
          </Button>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {orderDetails.zaloMessages.map((message: any) => (
          <div
            key={message.id}
            className={`flex ${message.direction === 'outgoing' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.direction === 'outgoing'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-900'
              }`}
            >
              <div className="text-sm">{message.content}</div>
              <div
                className={`text-xs mt-1 ${
                  message.direction === 'outgoing'
                    ? 'text-blue-100'
                    : 'text-gray-500'
                }`}
              >
                {message.sender}
                {' '}
                •
                {new Date(message.timestamp).toLocaleString('vi-VN')}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
