'use client';

import type { IModalDefaultProps } from '@/types/default';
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
import { useGetConversionBySourceQuery } from '@/generated/graphql';
import { IconFileExport, IconX } from '@tabler/icons-react';
import { Lightbulb, LineChart, Timer } from 'lucide-react';

type ModalConversionAnalysisProps = {} & IModalDefaultProps;

const ModalConversionAnalysis = ({
  open,
  onClose,
}: ModalConversionAnalysisProps) => {
  const { data: dataConversionBy } = useGetConversionBySourceQuery({
    skip: !open,
  });

  const timeFrames = [
    { label: 'Trong 24h đầu', value: 45 },
    { label: 'Trong 3 ngày', value: 73 },
    { label: 'Trong 1 tuần', value: 89 },
    { label: 'Sau 1 tuần', value: 11 },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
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
                {(dataConversionBy?.getConversionBySource?.sources ?? []).map(
                  (channel, index) => {
                    const key = `${index}`;
                    const conversionRate = channel?.conversionRate ?? 0;
                    const convertedLeads = channel?.convertedLeads ?? 0;
                    const source = channel?.source ?? '';
                    const totalLeads = channel?.totalLeads ?? 0;
                    const leadRate
                      = totalLeads > 0
                        ? Math.round((convertedLeads / totalLeads) * 100)
                        : 0;

                    return (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">
                            {source}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">
                              {conversionRate}
                              %
                            </span>
                            <span className="text-xs text-green-500">
                              {leadRate}
                              %
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={conversionRate}
                            className="h-2 flex-1"
                          />
                          <span className="text-xs text-gray-500 truncate">
                            {totalLeads}
                            {' '}
                            leads
                          </span>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="flex items-center gap-2 font-medium mb-4">
                <Lightbulb className="h-5 w-5" />
                Gợi ý tối ưu
              </h3>
              <div className="space-y-3">
                {dataConversionBy?.getConversionBySource?.recommendations.map(
                  (tip, index) => {
                    const key = `${index}`;
                    return (
                      <div
                        key={key}
                        className="flex items-start gap-3 p-3 rounded-lg border"
                      >
                        <p className="text-sm text-gray-600">{tip}</p>
                      </div>
                    );
                  },
                )}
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
                      <span className="text-sm text-gray-600">
                        {frame.label}
                      </span>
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
