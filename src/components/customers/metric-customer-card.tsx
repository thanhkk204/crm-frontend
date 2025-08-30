'use client';
import { cn } from '@/utils/cn';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../shadcn-ui/card';

type MetricCustomerCardProps = {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  period: string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'pink' | 'purple' | 'yellow' | 'red';
};

const colorClasses = {
  blue: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
  green: 'bg-green-50 border-green-200 hover:bg-green-100',
  pink: 'bg-pink-50 border-pink-200 hover:bg-pink-100',
  purple: 'bg-purple-50 border-purple-200 hover:bg-purple-100',
  yellow: 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100',
  red: 'bg-red-50 border-red-200 hover:bg-red-100',
};

export function MetricCustomerCard({
  title,
  value,
  change,
  changeType,
  period,
  icon,
  color,
}: MetricCustomerCardProps) {
  return (
    <Card
      className={cn(
        'transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer',
        colorClasses[color],
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          {icon}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'flex items-center gap-1 text-sm font-medium',
                changeType === 'increase' ? 'text-green-600' : 'text-red-600',
              )}
            >
              {changeType === 'increase'
                ? (
                    <TrendingUp className="h-4 w-4" />
                  )
                : (
                    <TrendingDown className="h-4 w-4" />
                  )}
              {change}
            </div>
            <span className="text-sm text-gray-500">{period}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
