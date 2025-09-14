'use client';

import {
  BarChart3,
  DollarSign,
  MessageSquare,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';

type CreateReportDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const reportTypes = [
  {
    id: 'revenue',
    label: 'Doanh số',
    icon: DollarSign,
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200',
  },
  {
    id: 'performance',
    label: 'Hiệu suất',
    icon: Target,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  {
    id: 'interaction',
    label: 'Tương tác',
    icon: MessageSquare,
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    borderColor: 'border-purple-200',
  },
  {
    id: 'comparison',
    label: 'So sánh',
    icon: BarChart3,
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
    borderColor: 'border-orange-200',
    selected: true,
  },
  {
    id: 'customers',
    label: 'Khách hàng',
    icon: Users,
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
  },
  {
    id: 'leads',
    label: 'Nguồn Lead',
    icon: Zap,
    bgColor: 'bg-yellow-50',
    iconColor: 'text-yellow-600',
    borderColor: 'border-yellow-200',
  },
];

export default function CreateReportDialog({
  open,
  onOpenChange,
}: CreateReportDialogProps) {
  const [selectedType, setSelectedType] = useState('comparison');
  const [reportName, setReportName] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [productFilter, setProductFilter] = useState('all');
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [autoSchedule, setAutoSchedule] = useState(false);
  const [scheduleFrequency, setScheduleFrequency] = useState('daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    // TODO: Implement actual form submission logic
    onOpenChange(false);
  };

  const handleCancel = () => {
    // Reset form
    setSelectedType('comparison');
    setReportName('');
    setReportDescription('');
    setStartDate('');
    setEndDate('');
    setProductFilter('all');
    setEmployeeFilter('all');
    setAutoSchedule(false);
    setScheduleFrequency('daily');
    onOpenChange(false);
  };

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <DialogHeader className="pb-4">
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Tạo báo cáo mới
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Report Type Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Loại báo cáo
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {reportTypes.map((type) => {
                const isSelected = selectedType === type.id;
                return (
                  <div
                    key={type.id}
                    role="button"
                    tabIndex={0}
                    className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all group ${
                      isSelected
                        ? `${type.borderColor} ${type.bgColor} ring-2 ring-blue-500 ring-opacity-20`
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedType(type.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedType(type.id);
                      }
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg transition-all ${
                          isSelected
                            ? type.bgColor
                            : 'bg-gray-50 group-hover:bg-gray-100'
                        }`}
                      >
                        <type.icon
                          className={`w-5 h-5 transition-all ${
                            isSelected
                              ? type.iconColor
                              : 'text-gray-500 group-hover:text-gray-700'
                          }`}
                        />
                      </div>
                      <span
                        className={`font-medium transition-all ${
                          isSelected
                            ? 'text-gray-900'
                            : 'text-gray-700 group-hover:text-gray-900'
                        }`}
                      >
                        {type.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Report Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="reportName"
                className="text-sm font-medium text-gray-700"
              >
                Tên báo cáo
              </Label>
              <Input
                id="reportName"
                placeholder="Nhập tên báo cáo..."
                value={reportName}
                onChange={e => setReportName(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Report Description */}
            <div className="space-y-2">
              <Label
                htmlFor="reportDescription"
                className="text-sm font-medium text-gray-700"
              >
                Mô tả
              </Label>
              <Input
                id="reportDescription"
                placeholder="Mô tả ngắn gọn..."
                value={reportDescription}
                onChange={e => setReportDescription(e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Date Range */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">
              Khoảng thời gian
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate" className="text-xs text-gray-600">
                  Từ ngày
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate" className="text-xs text-gray-600">
                  Đến ngày
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-gray-700">Bộ lọc</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="productFilter"
                  className="text-xs text-gray-600"
                >
                  Sản phẩm
                </Label>
                <Select value={productFilter} onValueChange={setProductFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Tất cả sản phẩm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả sản phẩm</SelectItem>
                    <SelectItem value="product1">Sản phẩm A</SelectItem>
                    <SelectItem value="product2">Sản phẩm B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="employeeFilter"
                  className="text-xs text-gray-600"
                >
                  Nhân viên
                </Label>
                <Select
                  value={employeeFilter}
                  onValueChange={setEmployeeFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tất cả nhân viên" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả nhân viên</SelectItem>
                    <SelectItem value="emp1">Nhân viên A</SelectItem>
                    <SelectItem value="emp2">Nhân viên B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Auto Schedule */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="autoSchedule"
                checked={autoSchedule}
                onCheckedChange={checked =>
                  setAutoSchedule(checked as boolean)}
              />
              <Label
                htmlFor="autoSchedule"
                className="text-sm font-medium text-gray-700"
              >
                Lập lịch tự động
              </Label>
            </div>
            {autoSchedule && (
              <Select
                value={scheduleFrequency}
                onValueChange={setScheduleFrequency}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Hàng ngày</SelectItem>
                  <SelectItem value="weekly">Hàng tuần</SelectItem>
                  <SelectItem value="monthly">Hàng tháng</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-6"
            >
              Tạo báo cáo
            </Button>
          </div>
        </form>
      </DialogContent>
    </NonModalDialog>
  );
}
