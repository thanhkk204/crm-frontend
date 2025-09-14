'use client';

import { addDays, subDays } from 'date-fns';
import { useState } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import { DatePicker } from '@/components/shadcn-ui/date-picker';
import {
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';

type CustomRangeDialogProps = {
  open: boolean;
  onOpenChangeAction: (open: boolean) => void;
  onApplyAction: (dateRange: { from: Date; to?: Date }) => void;
};

type QuickPick = 'last30' | 'last3months' | 'yearToDate' | 'lastYear';

export const CustomRangeDialog = ({
  open,
  onOpenChangeAction,
  onApplyAction,
}: CustomRangeDialogProps) => {
  const [date, setDate] = useState<{ from: Date; to?: Date }>(() => {
    return {
      from: new Date(),
      to: addDays(new Date(), 30),
    };
  });

  const handleQuickPick = (type: QuickPick) => {
    const today = new Date();
    switch (type) {
      case 'last30':
        setDate({ from: subDays(today, 30), to: today });
        break;
      case 'last3months':
        setDate({ from: subDays(today, 90), to: today });
        break;
      case 'yearToDate':
        setDate({ from: new Date(today.getFullYear(), 0, 1), to: today });
        break;
      case 'lastYear':
        setDate({ from: subDays(today, 365), to: today });
        break;
      default:
        break;
    }
  };

  const handleApplyClick = () => {
    onApplyAction(date);
    onOpenChangeAction(false);
  };

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChangeAction}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Chọn khoảng thời gian</DialogTitle>
          <DialogDescription>
            Chọn ngày bắt đầu và ngày kết thúc hoặc sử dụng các tùy chọn chọn
            nhanh.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="start-date" className="text-sm font-medium">
                  Ngày bắt đầu
                </label>
                <DatePicker
                  value={date.from}
                  onChange={(d: Date | undefined) =>
                    setDate(prev => ({ ...prev, from: d || new Date() }))}
                />
              </div>
              <div>
                <label htmlFor="end-date" className="text-sm font-medium">
                  Ngày kết thúc
                </label>
                <DatePicker
                  value={date.to}
                  onChange={(d: Date | undefined) =>
                    setDate(prev => ({ ...prev, to: d }))}
                />
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">Hoặc chọn nhanh:</h4>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleQuickPick('last30')}
                >
                  30 ngày qua
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickPick('last3months')}
                >
                  3 tháng qua
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickPick('yearToDate')}
                >
                  Từ đầu năm
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickPick('lastYear')}
                >
                  1 năm qua
                </Button>
              </div>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChangeAction(false)}>
            Hủy
          </Button>
          <Button onClick={handleApplyClick}>Áp dụng</Button>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};
