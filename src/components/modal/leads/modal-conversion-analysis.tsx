'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Progress } from '@/components/shadcn-ui/progress';
import { IconFileExport, IconX } from '@tabler/icons-react';
import { Lightbulb, LineChart, Timer } from 'lucide-react';

type ModalConversionAnalysisProps = {
  isOpen: boolean;
  onClose: () => void;
};

const ModalConversionAnalysis = ({ isOpen, onClose }: ModalConversionAnalysisProps) => {
  const conversionChannels = [
    {
      name: 'Facebook Ads',
      leads: 156,
      rate: 24.3,
      change: '+3.2%',
    },
    {
      name: 'Google Ads',
      leads: 134,
      rate: 21.7,
      change: '+1.8%',
    },
    {
      name: 'Website Organic',
      leads: 98,
      rate: 19.2,
      change: '+2.1%',
    },
    {
      name: 'Referral',
      leads: 43,
      rate: 31.5,
      change: '+5.4%',
    },
  ];

  const timeFrames = [
    { label: 'Trong 24h đầu', value: 45 },
    { label: 'Trong 3 ngày', value: 73 },
    { label: 'Trong 1 tuần', value: 89 },
    { label: 'Sau 1 tuần', value: 11 },
  ];

  const optimizationTips = [
    {
      title: 'Tăng budget Referral',
      description: 'Conversion rate cao nhất (31.5%) nhưng volume thấp',
      color: 'bg-green-500',
      icon: LineChart,
    },
    {
      title: 'Tối ưu Facebook Ads',
      description: 'Volume cao nhưng có thể cải thiện chất lượng leads',
      color: 'bg-blue-500',
      icon: Lightbulb,
    },
    {
      title: 'Follow-up nhanh hơn',
      description: '45% conversion trong 24h đầu',
      color: 'bg-orange-500',
      icon: Timer,
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent size="5xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2 text-xl">
              <LineChart className="h-5 w-5" />
              Phân tích tỷ lệ chuyển đổi chi tiết
              <span className="text-green-500 text-sm ml-2">+18.5%</span>
            </DialogTitle>
          </div>
        </DialogHeader>

        <DialogBody>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="flex items-center gap-2 font-medium mb-4">
                <LineChart className="h-5 w-5" />
                Kênh conversion cao nhất
              </h3>
              <div className="space-y-4">
                {conversionChannels.map(channel => (
                  <div key={channel.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{channel.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {channel.rate}
                          %
                        </span>
                        <span className="text-xs text-green-500">{channel.change}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={channel.rate} className="h-2" />
                      <span className="text-xs text-gray-500">
                        {channel.leads}
                        {' '}
                        leads
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="flex items-center gap-2 font-medium mb-4">
                <Lightbulb className="h-5 w-5" />
                Gợi ý tối ưu
              </h3>
              <div className="space-y-3">
                {optimizationTips.map(tip => (
                  <div
                    key={tip.title}
                    className="flex items-start gap-3 p-3 rounded-lg border"
                  >
                    <div className={`${tip.color} p-2 rounded-lg`}>
                      <tip.icon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">{tip.title}</h4>
                      <p className="text-sm text-gray-600">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 col-span-2">
              <h3 className="flex items-center gap-2 font-medium mb-4">
                <Timer className="h-5 w-5" />
                Conversion theo thời gian
              </h3>
              <div className="space-y-3">
                {timeFrames.map(frame => (
                  <div key={frame.label} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{frame.label}</span>
                      <span className="text-sm font-medium">
                        {frame.value}
                        %
                      </span>
                    </div>
                    <Progress value={frame.value} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>
          </div>

        </DialogBody>

        <DialogFooter className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center justify-between gap-1 text-sm text-gray-500">
            <span>Dữ liệu cập nhật: 5 phút trước | Độ tin cậy: </span>
            <span className="text-green-600 font-medium">95%</span>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              <IconX className="h-4 w-4 mr-2" />
              Đóng
            </Button>
            <Button variant="default" size="sm">
              <IconFileExport className="h-4 w-4 mr-2" />
              Xuất báo cáo
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalConversionAnalysis;
