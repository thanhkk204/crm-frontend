'use client';
import { cn } from '@/utils/cn';
import { Award, Crown, RotateCcw, Shield, Star, Users } from 'lucide-react';
import TrendingBox from '../dashboard/trending-box';
import TextWithIcon from '../design/text-with-icon';
import { Card, CardContent, CardHeader } from '../shadcn-ui/card';

type CustomerTierCardProps = {
  title: string;
  count: number;
  growth: number;
  type: 'diamond' | 'gold' | 'silver' | 'bronze' | 'new' | 'return';
  className?: string;
};

const tierConfig = {
  diamond: {
    icon: Crown,
    bgGradient: 'tier-diamond',
    iconBg: 'purple',
    iconColor: 'text-purple-700',
    textColor: 'text-purple-900',
    badge: 'bg-purple-100 text-purple-800',
    border: 'bg-purple-300',
  },
  gold: {
    icon: Star,
    bgGradient: 'tier-gold',
    iconBg: 'yellow',
    iconColor: 'text-yellow-700',
    textColor: 'text-yellow-900',
    badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    border: 'bg-yellow-300',
  },
  silver: {
    icon: Shield,
    bgGradient: 'tier-silver',
    iconBg: 'gray',
    iconColor: 'text-gray-700',
    textColor: 'text-gray-900',
    badge: 'bg-gray-100 text-gray-800 border-gray-200',
    border: 'bg-gray-300',
  },
  bronze: {
    icon: Award,
    bgGradient: 'tier-bronze',
    iconBg: 'orange',
    iconColor: 'text-orange-700',
    textColor: 'text-orange-900',
    badge: 'bg-orange-100 text-orange-800 border-orange-200',
    border: 'bg-orange-300',
  },
  new: {
    icon: Users,
    bgGradient: 'tier-new',
    iconBg: 'blue',
    iconColor: 'text-blue-700',
    textColor: 'text-blue-900',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
    border: 'bg-blue-300',
  },
  return: {
    icon: RotateCcw,
    bgGradient: 'tier-return',
    iconBg: 'purple',
    iconColor: 'text-purple-700',
    textColor: 'text-purple-900',
    badge: 'bg-purple-100 text-purple-800 border-purple-200',
    border: 'bg-purple-300',
  },
};

export function CustomerTierCard({ title, count, growth, type, className }: CustomerTierCardProps) {
  const config = tierConfig[type];
  const Icon = config.icon;

  return (
    <Card className={cn(
      'relative overflow-hidden transition-all duration-300 hover:shadow-xl group cursor-pointer border-2 border-transparent min-w-0',
      className,
    )}
    >
      <div className={cn('absolute h-2 left-0 right-0 top-0', config?.border)}></div>
      <CardHeader className="relative pb-3 pt-6">
        <TextWithIcon
          icon={config.icon as any}
          childrenWrapper={<Icon className={cn('w-6 h-6 shrink-0')} />}
          classNameIcon={cn(config?.iconBg)}
          title={title}
          description={count?.toString()}
          color={config?.iconBg as any}
          className="[&>div>p]:text-xl sm:[&>div>p]:text-2xl [&>div>p]:font-semibold [&>div>p]:text-black [&>div>h3]:text-gray-500 gap-3 min-w-0 [&>div]:min-w-0 [&>div>h3]:truncate"
        />
      </CardHeader>

      <CardContent className="relative pt-0 pb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <TrendingBox isUp value={growth} />
          <span className="text-xs text-gray-500">so với tháng trước</span>
        </div>
      </CardContent>
    </Card>
  );
}
