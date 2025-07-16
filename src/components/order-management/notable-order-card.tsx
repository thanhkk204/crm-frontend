/* eslint-disable react/no-array-index-key */
'use client';
import type { FC } from 'react';

type NotableOrderCardProps = {
  id: string;
  customer: string;
  status: string[];
};

const NotableOrderCard: FC<NotableOrderCardProps> = ({ id, customer, status }) => {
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
          {status.map((s, sIndex) => (
            <span
              key={sIndex}
              className={`px-2 py-1 text-xs rounded-full ${
                s === 'Quá hạn' ? 'bg-red-200 text-red-800' : 'bg-orange-200 text-orange-800' // Darker shades for status tags
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotableOrderCard;
