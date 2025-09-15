'use client';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { useState } from 'react';

type FunnelStageData = {
  statusLabel: string;
  count: number;
  formattedPercentage: string;
  statusColor: string;
};

type FunnelStagePopoverProps = {
  stage: FunnelStageData;
  children: React.ReactNode;
  dropoffRate?: string;
};

const FunnelStagePopover = ({
  stage,
  children,
  dropoffRate,
}: FunnelStagePopoverProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="cursor-pointer"
        >
          {children}
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="w-48 p-0 bg-slate-800 border-0 shadow-lg rounded-lg"
        side="right"
        align="center"
        sideOffset={8}
        avoidCollisions={true}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="p-3 text-white">
          {/* Header */}
          <div className="text-sm font-medium text-white mb-2">
            {stage.statusLabel}
          </div>

          {/* Metrics */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-300">Số lượng:</span>
              <span className="text-sm font-semibold text-white">
                {stage.count}
                {' '}
                leads
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-300">Tỷ lệ:</span>
              <span className="text-sm font-semibold text-white">
                {stage.formattedPercentage}
              </span>
            </div>
            {dropoffRate && Number.parseFloat(dropoffRate) > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-300">Tỷ lệ rớt:</span>
                <span className="text-sm font-semibold text-red-400">
                  {dropoffRate}
                  %
                </span>
              </div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default FunnelStagePopover;
