'use client';

import type { IModalDefaultProps } from '@/types/default';
import { IconFileExport, IconX } from '@tabler/icons-react';
import { get } from 'lodash-es';
import { Lightbulb, LineChart, Timer } from 'lucide-react';
import ConversionRecommendationItem from '@/components/conversion/conversion-recommendation-item';
import ConversionSourceItem from '@/components/conversion/conversion-source-item';
import ConversionTimeFrameItem from '@/components/conversion/conversion-time-frame-item';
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
import RenderLoopChildren from '@/components/ui/render-loop-chilren';
import { useGetConversionBySourceQuery } from '@/generated/graphql';

type ModalConversionAnalysisProps = {} & IModalDefaultProps;

const timeFrames = [
  { label: 'Trong 24h đầu', key: 'within24h' },
  { label: 'Trong 3 ngày', key: 'within3days' },
  { label: 'Trong 1 tuần', key: 'within1week' },
  { label: 'Sau 1 tuần', key: 'after1week' },
];

const ModalConversionAnalysis = ({
  open,
  onClose,
}: ModalConversionAnalysisProps) => {
  const { data: dataConversionBy, loading } = useGetConversionBySourceQuery({
    skip: !open,
  });
  const recommendations = dataConversionBy?.getConversionBySource?.recommendations ?? [];
  const sources = dataConversionBy?.getConversionBySource?.sources ?? [];
  const conversionByTime = dataConversionBy?.getConversionBySource?.conversionByTime ?? {};

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent size="5xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2 text-xl">
              <LineChart className="h-5 w-5" />
              Phân tích tỷ lệ chuyển đổi chi tiết
              {/* <span className="text-green-500 text-sm ml-2">+18.5%</span> */}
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
                <RenderLoopChildren
                  loading={loading}
                  renderLoading={<ConversionSourceItem isSkeleton />}
                >
                  {sources.map(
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
                        <ConversionSourceItem
                          key={key}
                          source={source}
                          conversionRate={conversionRate}
                          leadRate={leadRate}
                          totalLeads={totalLeads}
                        />
                      );
                    },
                  )}
                </RenderLoopChildren>

              </div>
            </Card>

            <Card className="p-4">
              <h3 className="flex items-center gap-2 font-medium mb-4">
                <Lightbulb className="h-5 w-5" />
                Gợi ý tối ưu
              </h3>
              <div className="space-y-3">
                <RenderLoopChildren
                  loading={loading}
                  renderLoading={<ConversionRecommendationItem isSkeleton />}
                >
                  {recommendations.map(
                    (tip, index) => {
                      const key = `${index}`;
                      return (
                        <ConversionRecommendationItem key={key}>
                          {tip}
                        </ConversionRecommendationItem>
                      );
                    },
                  )}
                </RenderLoopChildren>

              </div>
            </Card>

            <Card className="p-4 col-span-2">
              <h3 className="flex items-center gap-2 font-medium mb-4">
                <Timer className="h-5 w-5" />
                Conversion theo thời gian
              </h3>
              <div className="space-y-3">
                <RenderLoopChildren
                  loading={loading}
                  renderLoading={<ConversionTimeFrameItem isSkeleton />}
                >
                  {timeFrames.map((frame) => {
                    const currentConversion = get(conversionByTime, frame?.key);
                    return (
                      <ConversionTimeFrameItem
                        key={frame?.key}
                        label={frame?.label}
                        value={currentConversion?.rate ?? 0}
                      />
                    );
                  })}
                </RenderLoopChildren>

              </div>
            </Card>
          </div>
        </DialogBody>

        <DialogFooter className="flex items-center justify-end flex-wrap gap-2">
          {/* <div className="flex items-center justify-between gap-1 text-sm text-gray-500">
            <span>Dữ liệu cập nhật: 5 phút trước | Độ tin cậy: </span>
            <span className="text-green-600 font-medium">95%</span>
          </div> */}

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
