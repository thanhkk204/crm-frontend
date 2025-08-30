'use client';

import { cn } from '@/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '../shadcn-ui/card';

type RemarketingItem = {
  label: string;
  value: number;
  subtitle?: string;
  percentage?: number;
  priority: 'high' | 'medium' | 'info';
  isPercentage?: boolean;
};

type RemarketingCardProps = {
  title: string;
  items: RemarketingItem[];
};

const priorityClasses = {
  high: 'bg-red-50 text-red-700 border-red-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
};

const valueClasses = {
  high: 'text-red-600',
  medium: 'text-yellow-600',
  info: 'text-blue-600',
};

export function RemarketingCard({ title, items }: RemarketingCardProps) {
  return (
    <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, index) => {
            const key = `key-${index}`;
            return (
              <div
                key={key}
                className={cn(
                  'p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md',
                  priorityClasses[item.priority],
                )}
              >
                <div className="text-center">
                  <div
                    className={cn(
                      'text-3xl font-bold mb-2',
                      valueClasses[item.priority],
                    )}
                  >
                    {item.value}
                    {item.isPercentage && '%'}
                  </div>
                  <p className="text-sm font-medium mb-1">{item.label}</p>
                  {item.subtitle && (
                    <p className="text-xs opacity-75">{item.subtitle}</p>
                  )}
                  {item.percentage && (
                    <p className="text-xs font-medium mt-1">
                      {item.percentage}
                      % tổng KH
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
