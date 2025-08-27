'use client';
import type { OrderState } from '@/generated/graphql';
import type { FC } from 'react';
import { ORDER_STATE_LABELS } from '@/types/order';
import BadgeUrgent from '../core-ui/badge-urgent';

type NotableOrderCardProps = {
  id: string;
  customer: string;
  status: OrderState;
  isDue?: boolean;
};

const NotableOrderCard: FC<NotableOrderCardProps> = ({ id, customer, isDue, status }) => {
  const currentOption = (ORDER_STATE_LABELS as any)?.[status as any] ?? '';
  return (
    <div className="p-4 rounded-lg shadow-sm bg-red-50">
      {' '}
      {/* Using red-50 as per image */}
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-red-800">{id}</p>
          {' '}
          {/* Darker red for ID */}
          <p className="text-sm text-red-600">{customer}</p>
          {' '}
          {/* Slightly lighter red for customer */}
        </div>
        <div className="flex gap-2">
          {isDue && (
            <BadgeUrgent
              variant="solid"
              color="red"
              disableHover
            >
              Quá hạn
            </BadgeUrgent>
          )}
          {currentOption && (
            <BadgeUrgent
              variant="solid"
              color="red"
              disableHover
            >
              {currentOption}
            </BadgeUrgent>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotableOrderCard;
