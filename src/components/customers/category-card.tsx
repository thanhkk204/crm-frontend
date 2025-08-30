'use client';

import { Badge } from '../shadcn-ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../shadcn-ui/card';

type CategoryItem = {
  label: string;
  value: string;
  revenue: string;
};

type CategoryCardProps = {
  title: string;
  items: CategoryItem[];
  icon?: React.ReactNode;
};

export function CategoryCard({ title, items, icon }: CategoryCardProps) {
  return (
    <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {items.map((item, index) => {
            const key = `card-${index}`;
            return (
              <div
                key={key}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Doanh thu TB:
                    {item.revenue}
                  </p>
                </div>
                <Badge variant="outline" className="text-xs">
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
