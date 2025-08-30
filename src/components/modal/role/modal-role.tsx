'use client';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { useCallback } from 'react';

type ModalRoleProps = {} & IModalDefaultProps;

const ModalRole: FC<ModalRoleProps> = ({ open, onClose }) => {
  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tạo vai trò mới</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <InputField
                required
                label="Tên vai trò"
                placeholder="Nhập tên vai trò"
              />
              <SelectField
                options={[]}
                placeholder="Chọn trạng thái"
                label="Trạng thái"
              />
            </div>

            <TextAreaField
              label="Mô tả"
              placeholder="Mô tả vai trò và trách nhiệm"
              rows={3}
              required
            />

            {/* Department Permissions */}
            <div className="space-y-7">
              <WapperField label="Phòng ban áp dụng">
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <CheckboxField
                    name="dept-kinh-doanh"
                    label="Phòng kinh doanh"
                  />
                  <CheckboxField
                    name="dept-marketing"
                    label="Phòng Marketing"
                  />
                  <CheckboxField name="dept-nhan-su" label="Phòng Nhân sự" />
                  <CheckboxField
                    name="dept-cong-nghe"
                    label="Phòng Công nghệ"
                  />
                </div>
              </WapperField>

              <WapperField label="Nhóm áp dụng">
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <CheckboxField name="team-sales-a" label="Sales Team A" />
                  <CheckboxField name="team-sales-b" label="Sales Team B" />
                  <CheckboxField name="team-marketing" label="Phòng Nhân sự" />
                  <CheckboxField name="dept-cong-nghe" label="Marketing Team" />
                </div>
              </WapperField>
            </div>

            <WapperField label="Phân quyền" classWapper="!mt-8">
              <div className="border p-3 rounded-md space-y-5">
                <WapperField label="Leads" classWapper="space-y-3">
                  <SelectField options={[]} label="Quyền xem" />
                  <div className="grid grid-cols-2 gap-4">
                    <CheckboxField name="leads-create" label="Tạo mới" />
                    <CheckboxField name="leads-edit" label="Chỉnh sửa" />
                    <CheckboxField name="leads-delete" label="Xóa" />
                    <CheckboxField name="leads-export" label="Xuất dữ liệu" />
                  </div>
                </WapperField>

                <WapperField label="Deals" classWapper="space-y-3">
                  <SelectField options={[]} label="Quyền xem" />
                  <div className="grid grid-cols-2 gap-4">
                    <CheckboxField name="leads-create" label="Tạo mới" />
                    <CheckboxField name="leads-edit" label="Chỉnh sửa" />
                    <CheckboxField name="leads-delete" label="Xóa" />
                    <CheckboxField name="leads-export" label="Xuất dữ liệu" />
                  </div>
                </WapperField>

                <WapperField label="Khách hàng" classWapper="space-y-3">
                  <SelectField options={[]} label="Quyền xem" />
                  <div className="grid grid-cols-2 gap-4">
                    <CheckboxField name="leads-create" label="Tạo mới" />
                    <CheckboxField name="leads-edit" label="Chỉnh sửa" />
                    <CheckboxField name="leads-delete" label="Xóa" />
                    <CheckboxField name="leads-export" label="Xuất dữ liệu" />
                  </div>
                </WapperField>

                <WapperField label="Báo cáo" classWapper="space-y-3">
                  <SelectField options={[]} label="Quyền xem" />
                  <div className="grid grid-cols-2 gap-4">
                    <CheckboxField name="leads-create" label="Tạo báo cáo" />
                    <CheckboxField name="leads-edit" label="Xuất báo cáo" />
                    <CheckboxField
                      name="leads-delete"
                      label="Báo cáo tùy chỉnh"
                    />
                  </div>
                </WapperField>

                <WapperField label="Cài đặt hệ thống" classWapper="space-y-3">
                  <SelectField options={[]} label="Quyền xem" />
                  <div className="grid grid-cols-2 gap-4">
                    <CheckboxField
                      name="leads-create"
                      label="Quản lý người dùng"
                    />
                    <CheckboxField
                      name="leads-edit"
                      label=">Cài đặt hệ thống"
                    />
                    <CheckboxField name="leads-delete" label="Tích hợp" />
                    <CheckboxField name="leads-delete" label="Bảo mật" />
                  </div>
                </WapperField>
              </div>
            </WapperField>
          </form>
        </DialogBody>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Hủy
          </Button>
          <Button>Tạo vai trò</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalRole;
