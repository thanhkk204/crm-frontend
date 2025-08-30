'use client';

import type { CalendarEvent } from './calendar-context';
import { IconCalendar, IconTrash } from '@tabler/icons-react';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { BsSave } from 'react-icons/bs';
import { Button } from '../shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../shadcn-ui/dialog';
import { Input } from '../shadcn-ui/input';
import { Label } from '../shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../shadcn-ui/select';
import { Textarea } from '../shadcn-ui/textarea';
import { useCalendar } from './calendar-context';

export default function EventModal() {
  const { state, dispatch } = useCalendar();
  const [formData, setFormData] = useState<Partial<CalendarEvent>>({});

  useEffect(() => {
    if (state.selectedEvent) {
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setFormData(state.selectedEvent);
    }
  }, [state.selectedEvent]);

  const handleClose = () => {
    dispatch({ type: 'SET_MODAL_OPEN', payload: false });
    dispatch({ type: 'SET_SELECTED_EVENT', payload: null });
    setFormData({});
  };

  const handleSave = () => {
    if (!formData.title || !formData.start || !formData.end) {
      return;
    }

    const eventData: CalendarEvent = {
      id: formData.id || Date.now().toString(),
      title: formData.title,
      start: new Date(formData.start),
      end: new Date(formData.end),
      type: formData.type || 'meeting',
      description: formData.description,
      duration: formData.duration || 60,
    };

    if (formData.id) {
      dispatch({ type: 'UPDATE_EVENT', payload: eventData });
    } else {
      dispatch({ type: 'ADD_EVENT', payload: eventData });
    }

    handleClose();
  };

  const handleDelete = () => {
    if (formData.id) {
      dispatch({ type: 'DELETE_EVENT', payload: formData.id });
      handleClose();
    }
  };

  const updateFormData = (field: keyof CalendarEvent, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const eventTypeLabels = {
    meeting: 'Họp khách hàng',
    internal: 'Họp nội bộ',
    break: 'Nghỉ giải lao',
    important: 'Quan trọng',
    holiday: 'Nghỉ lễ',
  };

  return (
    <Dialog open={state.isModalOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IconCalendar className="h-5 w-5" />
            {formData.id ? 'Chỉnh sửa sự kiện' : 'Tạo sự kiện mới'}
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Tiêu đề sự kiện</Label>
              <Input
                id="title"
                value={formData.title || ''}
                onChange={e => updateFormData('title', e.target.value)}
                placeholder="Nhập tiêu đề sự kiện..."
                className="focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Loại sự kiện</Label>
              <Select
                value={formData.type}
                onValueChange={value => updateFormData('type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn loại sự kiện" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(eventTypeLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start">Thời gian bắt đầu</Label>
                <Input
                  id="start"
                  type="datetime-local"
                  value={
                    formData.start
                      ? format(new Date(formData.start), 'yyyy-MM-dd\'T\'HH:mm')
                      : ''
                  }
                  onChange={e => updateFormData('start', e.target.value)}
                  className="focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end">Thời gian kết thúc</Label>
                <Input
                  id="end"
                  type="datetime-local"
                  value={
                    formData.end
                      ? format(new Date(formData.end), 'yyyy-MM-dd\'T\'HH:mm')
                      : ''
                  }
                  onChange={e => updateFormData('end', e.target.value)}
                  className="focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Thời lượng (phút)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration || 60}
                onChange={e =>
                  updateFormData('duration', Number.parseInt(e.target.value))}
                className="focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Mô tả</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={e => updateFormData('description', e.target.value)}
                placeholder="Thêm mô tả cho sự kiện..."
                className="focus:ring-blue-500 focus:border-blue-500"
                rows={3}
              />
            </div>
          </div>
        </DialogBody>

        <DialogFooter>
          <div className="flex justify-between pt-4">
            <div>
              {formData.id && (
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  className="flex items-center gap-2"
                >
                  <IconTrash className="h-4 w-4" />
                  Xóa
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleClose}>
                Hủy
              </Button>
              <Button onClick={handleSave} className="flex items-center gap-2">
                <BsSave className="h-4 w-4" />
                Lưu
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
