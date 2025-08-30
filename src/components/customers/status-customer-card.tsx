'use client';

import { cn } from '@/utils/cn';
import TextWithIcon from '../design/text-with-icon';
import { Card, CardContent, CardHeader, CardTitle } from '../shadcn-ui/card';
import { Progress } from '../shadcn-ui/progress';

type StatusItem = {
  label: string;
  value: number;
  percentage: number;
  color: 'green' | 'yellow' | 'blue' | 'red' | 'gray' | 'cyan' | 'orange';
  icon: React.ReactNode;
};

type StatusCardProps = {
  title: string;
  items: StatusItem[];
};

const textColorClasses = {
  green: 'green',
  yellow: 'text-yellow-700',
  blue: 'text-blue-700',
  red: 'text-red-700',
  gray: 'text-gray-700',
  cyan: 'text-cyan-700',
  orange: 'text-orange-700',
};

export function StatusCard({ title, items }: StatusCardProps) {
  return (
    <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item, index) => {
            const key = `card-${index}`;
            return (
              <div
                key={key}
                className="flex items-center justify-between group"
              >
                <TextWithIcon
                  color={item?.color as any}
                  icon={item?.icon as any}
                  childrenWrapper={item.icon}
                  title={item?.label}
                  rounded="lg"
                />
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-sm font-semibold text-gray-900">
                      {item.value}
                    </span>
                    <span
                      className={cn(
                        'text-xs ml-2 font-medium',
                        textColorClasses[item.color],
                      )}
                    >
                      (
                      {item.percentage}
                      %)
                    </span>
                  </div>
                  <div className="w-16">
                    <Progress
                      value={item.percentage}
                      className={cn(
                        'h-2 [&>*]:bg-current',
                        textColorClasses?.[item.color],
                      )}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
