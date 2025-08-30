'use client';

import type { IModalDefaultProps } from '@/types/default';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogControl,
  DialogDescription,
  DialogHeader,
} from '@/components/shadcn-ui/dialog';
import { DialogTitle } from '@radix-ui/react-dialog';
import {
  Award,
  CheckCircle,
  Clock,
  Crown,
  Shield,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';

type ModalCustomerTierProps = {} & IModalDefaultProps;

const tierData = [
  {
    id: 'diamond',
    name: 'Kim Cương (Diamond)',
    subtitle: 'Khách hàng VIP cao cấp nhất',
    icon: Crown,
    color: 'purple',
    bgGradient: 'from-purple-50 to-pink-50',
    borderColor: 'border-purple-200',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    criteria: [
      'Tổng chi tiêu: ≥ 10,000,000 VNĐ',
      'Số đơn hàng: ≥ 20 đơn',
      'Điểm engagement: ≥ 90/100',
      'Rủi ro churn: ≤ 10%',
      'Thời gian là khách hàng: ≥ 2 năm',
    ],
    benefits: [
      'Ưu đãi độc quyền 20-30%',
      'Account Manager riêng',
      'Hỗ trợ 24/7 ưu tiên cao',
      'Trải nghiệm cá nhân hóa',
      'Mời sự kiện VIP',
    ],
    stats: { count: 2, revenue: '32M', growth: 8 },
  },
  {
    id: 'gold',
    name: 'Vàng (Gold)',
    subtitle: 'Khách hàng trung thành cao',
    icon: Star,
    color: 'yellow',
    bgGradient: 'from-yellow-50 to-orange-50',
    borderColor: 'border-yellow-200',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    criteria: [
      'Tổng chi tiêu: 5,000,000 - 9,999,999 VNĐ',
      'Số đơn hàng: 10-19 đơn',
      'Điểm engagement: 70-89/100',
      'Rủi ro churn: 11-25%',
      'Thời gian là khách hàng: ≥ 1 năm',
    ],
    benefits: [
      'Ưu đãi 15-20%',
      'Hỗ trợ ưu tiên',
      'Chương trình loyalty đặc biệt',
      'Early access sản phẩm mới',
      'Tư vấn chuyên sâu',
    ],
    stats: { count: 2, revenue: '18M', growth: 5 },
  },
  {
    id: 'silver',
    name: 'Bạc (Silver)',
    subtitle: 'Khách hàng ổn định',
    icon: Shield,
    color: 'gray',
    bgGradient: 'from-gray-50 to-slate-50',
    borderColor: 'border-gray-200',
    iconBg: 'bg-gray-100',
    iconColor: 'text-gray-600',
    criteria: [
      'Tổng chi tiêu: 1,000,000 - 4,999,999 VNĐ',
      'Số đơn hàng: 5-9 đơn',
      'Điểm engagement: 50-69/100',
      'Rủi ro churn: 26-40%',
      'Thời gian là khách hàng: ≥ 6 tháng',
    ],
    benefits: [
      'Ưu đãi 10-15%',
      'Hỗ trợ tiêu chuẩn',
      'Newsletter và cập nhật',
      'Chương trình giới thiệu',
      'Tham gia khảo sát',
    ],
    stats: { count: 3, revenue: '9M', growth: 12 },
  },
  {
    id: 'bronze',
    name: 'Đồng (Bronze)',
    subtitle: 'Khách hàng mới hoặc thấp tương tác',
    icon: Award,
    color: 'orange',
    bgGradient: 'from-orange-50 to-red-50',
    borderColor: 'border-orange-200',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    criteria: [
      'Tổng chi tiêu: < 1,000,000 VNĐ',
      'Số đơn hàng: 1-4 đơn',
      'Điểm engagement: < 50/100',
      'Rủi ro churn: > 40%',
      'Thời gian là khách hàng: < 6 tháng',
    ],
    benefits: [
      'Ưu đãi 5-10%',
      'Hỗ trợ cơ bản',
      'Email marketing',
      'Chương trình welcome',
      'Tài liệu hướng dẫn',
    ],
    stats: { count: 2, revenue: '3M', growth: 3 },
  },
];

export function ModalCustomerTier({ open, onClose }: ModalCustomerTierProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-xl font-semibold">
            Định nghĩa phân hạng khách hàng
          </DialogTitle>
          <DialogDescription>
            Tiêu chí và quyền lợi từng phân loại khách hàng
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {tierData.map((tier) => {
              const Icon = tier.icon;

              return (
                <Card
                  key={tier.id}
                  className={`bg-gradient-to-br ${tier.bgGradient} ${tier.borderColor} border-2 transition-all duration-300 hover:shadow-lg`}
                >
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-xl ${tier.iconBg} shadow-sm`}
                        >
                          <Icon className={`w-6 h-6 ${tier.iconColor}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {tier.name}
                          </h3>
                          <p className="text-sm text-gray-600 font-normal">
                            {tier.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-sm">
                        <div className="text-center">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="font-semibold text-gray-900">
                              {tier.stats.count}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500">
                            khách hàng
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-gray-900">
                            {tier.stats.revenue}
                          </div>
                          <div className="text-xs text-gray-500">doanh thu</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="font-semibold text-green-600">
                              {tier.stats.growth}
                              %
                            </span>
                          </div>
                          <div className="text-xs text-gray-500">
                            tăng trưởng
                          </div>
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-600" />
                          Tiêu chí chính
                        </h4>
                        <ul className="space-y-3">
                          {tier.criteria.map((criterion, index) => {
                            const key = `criterion-${index}`;
                            return (
                              <li key={key} className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                                </div>
                                <span className="text-sm text-gray-700">
                                  {criterion}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Đặc quyền & Ưu đãi
                        </h4>
                        <ul className="space-y-3">
                          {tier.benefits.map((benefit, index) => {
                            const key = `benefit-${index}`;
                            return (
                              <li key={key} className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">
                                  {benefit}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>

                    {/* Upgrade Path */}
                    {tier.id !== 'diamond' && (
                      <div className="mt-6 p-4 bg-white/60 rounded-lg border border-white/40">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">
                            Nâng cấp lên hạng tiếp theo:
                          </span>
                          {' '}
                          Cần tăng
                          {tier.id === 'bronze'
                            ? '500K VNĐ chi tiêu và 1 đơn hàng'
                            : tier.id === 'silver'
                              ? '1M VNĐ chi tiêu và 5 đơn hàng'
                              : '5M VNĐ chi tiêu và 10 đơn hàng'}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </DialogBody>

        <DialogControl hiddenSubmit handleClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}
