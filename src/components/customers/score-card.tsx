'use client';

import { cn } from '@/utils/cn';
import { Badge } from '../shadcn-ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../shadcn-ui/card';

type ScoreBreakdown = {
  label: string;
  value: string;
  color: 'green' | 'yellow' | 'red' | 'purple' | 'gray';
};

type ScoreCardProps = {
  title: string;
  score: number;
  subtitle: string;
  breakdown: ScoreBreakdown[];
  icon: React.ReactNode;
  scoreColor?: 'blue' | 'red' | 'yellow' | 'green';
};

const scoreColorClasses = {
  blue: 'text-blue-600',
  red: 'text-red-600',
  yellow: 'text-yellow-600',
  green: 'text-green-600',
};

const badgeColorClasses = {
  green: 'bg-green-100 text-green-700 border-green-200',
  yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  red: 'bg-red-100 text-red-700 border-red-200',
  purple: 'bg-purple-100 text-purple-700 border-purple-200',
  gray: 'bg-gray-100 text-gray-700 border-gray-200',
};

export function ScoreCard({
  title,
  score,
  subtitle,
  breakdown,
  icon,
  scoreColor = 'blue',
}: ScoreCardProps) {
  return (
    <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-4">
          <div
            className={cn(
              'text-4xl font-bold mb-1',
              scoreColorClasses[scoreColor],
            )}
          >
            {score}
            {scoreColor === 'red' && '%'}
          </div>
          <p className="text-sm text-gray-600">{subtitle}</p>
        </div>
        <div className="space-y-2">
          {breakdown.map((item, index) => {
            const key = `breakdown-${index}`;
            return (
              <div key={key} className="flex items-center justify-between">
                <span className="text-xs text-gray-600">{item.label}</span>
                <Badge
                  variant="outline"
                  className={cn('text-xs', badgeColorClasses[item.color])}
                >
                  {item.value}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
