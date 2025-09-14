/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { CalendarEvent, CalendarEventCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { IconCalendar } from '@tabler/icons-react';
import { useFormik } from 'formik';
import { omit } from 'lodash-es';
import { useEffect, useId } from 'react';

import { BsSave } from 'react-icons/bs';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { optionCalendars } from '@/configs/options/calendar';
import { useCreateCalendarEventMutation } from '@/generated/graphql';
import { diffObjects } from '@/utils/clients/functions';
import DatePickerV2Field from '../custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '../custom-fields/select-field';
import { InputField } from '../custom-fields/text-field/input-field';
import TextAreaField from '../custom-fields/text-field/textarea-field';
import { Button } from '../shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '../shadcn-ui/dialog';

type EventModalProps = {
  reload?: () => void;
  event?: CalendarEvent;
} & IModalDefaultProps;

const validateEventModalSchema = z.object({
  title: z.string({
    required_error: 'Vui lòng nhập trên công việc',
  }).min(1),
  conferenceSolution: z.string({
    required_error: 'Vui lòng chọn lại sự kiện',
  }).min(1),
  startsAt: z.string({
    required_error: 'Vui lòng chọn ngày bắt đầu',
  }),
  endsAt: z.string({
    required_error: 'Vui lòng chọn ngày kết thúc',
  }),
});

export default function EventModal({ open, onClose, reload, event }: EventModalProps) {
  const formId = useId();
  const [createCalendarEvent, { loading }] = useCreateCalendarEventMutation();

  const formik = useFormik<CalendarEventCreateInput>({
    initialValues: {
      title: '',
      conferenceSolution: '',
      startsAt: '',
      endsAt: '',
    },
    validationSchema: toFormikValidationSchema(validateEventModalSchema),
    onSubmit: (values, { resetForm }) => {
      const newValues = event?.id ? { ...diffObjects(event, values), id: event?.id } : omit(values, ['id']);
      createCalendarEvent({
        variables: {
          data: newValues,
          upsert: !!event?.id,
        },
        onCompleted: () => {
          resetForm();
          reload?.();
          onClose?.();
          toast.success(event?.id ? 'Cập nhật sự kiện thành công' : 'Thêm mới sự kiện thành công');
        },
      });
    },
  });

  const handleClose = () => {
    formik?.resetForm();
    onClose?.();
  };

  useEffect(() => {
    if (event && open) {
      const startsAt = event?.startsAt;
      const endsAt = event?.endsAt;
      formik?.setValues({
        id: event?.id ?? '',
        endsAt: endsAt ? new Date(endsAt).toISOString() : undefined,
        startsAt: startsAt ? new Date(startsAt)?.toISOString() : undefined,
        description: event?.description ?? '',
        title: event?.title ?? '',
        conferenceSolution: event?.conferenceSolution ?? '',
      });
    }
  }, [event, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IconCalendar className="h-5 w-5" />
            {event?.id ? 'Chỉnh sửa sự kiện' : 'Tạo sự kiện mới'}
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form onSubmit={formik.handleSubmit} id={formId}>
            <div className="space-y-4">
              <InputField
                formik={formik}
                name="title"
                label="Tiêu đề sự kiện"
                placeholder="Nhập tiêu đề sự kiện..."
                required
              />

              <SelectField
                name="conferenceSolution"
                label="Loại sự kiện"
                placeholder="Chọn loại sự kiện"
                formik={formik}
                options={optionCalendars}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <DatePickerV2Field
                  label="Thời gian bắt đầu"
                  placeholder="Chọn thời gian bắt đầu"
                  required
                  selected={formik?.values?.startsAt
                    ? new Date(formik?.values?.startsAt)
                    : undefined}
                  onSelect={(e) => {
                    formik?.setFieldValue('startsAt', e?.toISOString());
                  }}
                  msgError={formik?.errors?.startsAt ?? ''}
                />

                <DatePickerV2Field
                  label="Thời gian kết thúc"
                  placeholder="Chọn thời gian kết thúc"
                  selected={formik?.values?.endsAt
                    ? new Date(formik?.values?.endsAt)
                    : undefined}
                  onSelect={(e) => {
                    formik?.setFieldValue('endsAt', e?.toISOString());
                  }}
                  required
                  msgError={formik?.errors?.endsAt ?? ''}
                />
              </div>

              {/* <InputField
                type="number"
                name="duration"
                label="Thời lượng (phút)"
              /> */}

              <TextAreaField
                formik={formik}
                name="description"
                label="Mô tả"
                placeholder="Thêm mô tả cho sự kiện..."
                rows={3}
              />
            </div>
          </form>

        </DialogBody>

        <DialogFooter>
          <div className="flex justify-between pt-4">
            {/* <div>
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
            </div> */}
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleClose}>
                Hủy
              </Button>
              <Button
                type="submit"
                form={formId}
                disabled={loading}
                className="flex items-center gap-2"
              >
                <BsSave className="h-4 w-4" />
                Lưu
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
}
