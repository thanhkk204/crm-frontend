'use client';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Eye,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { Badge } from '../shadcn-ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../shadcn-ui/card';

type AISuggestionCardProps = {
  type: 'high' | 'medium' | 'low';
  title: string;
  customers: Array<{
    name: string;
    days: number;
    isLink?: boolean;
  }>;
  className?: string;
};

const priorityConfig = {
  high: {
    icon: AlertTriangle,
    bgColor: 'bg-gradient-to-br from-red-50 to-pink-50',
    borderColor: 'border-red-200',
    iconColor: 'text-red-600',
    iconBg: 'bg-red-100',
    badge: 'bg-red-100 text-red-800 border-red-200',
    title: 'Ưu tiên cao',
    description: 'Cần hành động ngay lập tức',
  },
  medium: {
    icon: Eye,
    bgColor: 'bg-gradient-to-br from-yellow-50 to-orange-50',
    borderColor: 'border-yellow-200',
    iconColor: 'text-yellow-600',
    iconBg: 'bg-yellow-100',
    badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    title: 'Cần theo dõi',
    description: 'Theo dõi thường xuyên',
  },
  low: {
    icon: TrendingUp,
    bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
    borderColor: 'border-green-200',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
    badge: 'bg-green-100 text-green-800 border-green-200',
    title: 'Cơ hội bán thêm',
    description: 'Tiềm năng tăng doanh thu',
  },
};

export function AISuggestionCard({
  type,
  customers,
  className,
}: AISuggestionCardProps) {
  const config = priorityConfig[type];
  const Icon = config.icon;

  return (
    <Card
      className={cn(
        'transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border group',
        config.bgColor,
        config.borderColor,
        className,
      )}
    >
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3">
          <div
            className={cn(
              'p-2 rounded-lg transition-all duration-300 group-hover:scale-110',
              config.iconBg,
            )}
          >
            <Icon className={cn('w-5 h-5', config.iconColor)} />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900 text-sm">
              {config.title}
            </div>
            <div className="text-xs text-gray-600 mt-0.5">
              {config.description}
            </div>
          </div>
          <Badge className={cn('text-xs border', config.badge)}>
            {customers.filter(c => !c.isLink).length}
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {customers.map((customer, index) => {
            const key = `customers-${index}`;
            return (
              <div
                key={key}
                className={cn(
                  'flex items-center justify-between p-3 rounded-lg transition-all duration-200',
                  customer.isLink
                    ? 'bg-white/60 hover:bg-white/80 cursor-pointer border border-gray-200/50'
                    : 'bg-white/40 hover:bg-white/60',
                )}
              >
                <div className="flex-1">
                  <div
                    className={cn(
                      'text-sm font-medium transition-colors duration-200',
                      customer.isLink
                        ? 'text-blue-600 hover:text-blue-800 flex items-center gap-2'
                        : 'text-gray-900',
                    )}
                  >
                    {customer.name}
                    {customer.isLink && <ArrowRight className="w-3 h-3" />}
                  </div>
                </div>
                {!customer.isLink && (
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    {customer.days}
                    {' '}
                    ngày
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
