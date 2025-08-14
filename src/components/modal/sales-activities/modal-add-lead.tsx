'use client';

import type { Lead } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';

import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import { Button } from '@/components/shadcn-ui/button';
import { DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useFormik } from 'formik';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

const formSchema = z.object({
  customer: z.object({
    name: z.string({
      required_error: 'Tên khách hàng phải có ít nhất 2 ký tự',
    }),
    phone: z.string().min(9, 'Số điện thoại không hợp lệ'),
    email: z.string().email('Email không hợp lệ'),
  }),
  company: z.object({
    name: z.string().min(2, 'Tên công ty phải có ít nhất 2 ký tự'),
    position: z.string(),
    industry: z.string(),
    size: z.string(),
    website: z.string().url('Website không hợp lệ').optional(),
    address: z.string(),
  }),
  source: z.object({
    channel: z.string(),
    detail: z.string(),
    area: z.string(),
    assignee: z.string(),
  }),
  assigneeId: z.string().optional(),
  product: z.object({
    name: z.string(),
    budget: z.string(),
    timeline: z.string(),
    priority: z.string(),
  }),
  social: z.object({
    linkedin: z.string().url('LinkedIn URL không hợp lệ').optional(),
    facebook: z.string().url('Facebook URL không hợp lệ').optional(),
    preferredContact: z.string(),
    preferredTime: z.string(),
  }),
  description: z.string(),
  note: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

type ModalAddLeadProps = {
  lead?: Lead;
} & IModalDefaultProps;

const ModalAddLead: FC<ModalAddLeadProps> = ({ open, onClose }: ModalAddLeadProps) => {
  // Tạm thời hardcode options workspace members - cần implement hook sau
  const workspaceMembersOptions = [
    { label: 'Nguyễn Văn A', value: '1' },
    { label: 'Trần Thị B', value: '2' },
    { label: 'Lê Văn C', value: '3' },
  ];
  const loadingMembers = false;

  const formik = useFormik<FormValues>({
    initialValues: {
      customer: {
        name: '',
        phone: '',
        email: '',
      },
      company: {
        name: '',
        position: '',
        industry: '',
        size: '',
        website: '',
        address: '',
      },
      source: {
        channel: '',
        detail: '',
        area: '',
        assignee: '',
      },
      assigneeId: '',
      product: {
        name: '',
        budget: '',
        timeline: '',
        priority: '',
      },
      social: {
        linkedin: '',
        facebook: '',
        preferredContact: '',
        preferredTime: '',
      },
      description: '',
      note: '',
    },
    validationSchema: toFormikValidationSchema(formSchema),
    onSubmit: (_values) => {
      onClose?.();
    },
  });

  const handleClose = () => {
    onClose?.();
  };

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm Lead mới</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form onSubmit={formik.handleSubmit} className="space-y-8">
            {/* Thông tin khách hàng */}
            <WapperField label="Thông tin khách hàng">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-4">
                <InputField
                  formik={formik}
                  name="customer.name"
                  label="Tên khách hàng"
                  placeholder="Nhập tên khách hàng"
                  required
                />
                <InputField
                  formik={formik}
                  name="customer.phone"
                  label="Số điện thoại"
                  placeholder="Nhập số điện thoại"
                  required
                />
                <InputField
                  name="customer.email"
                  label="Email"
                  placeholder="Nhập email"
                  formik={formik}
                  classWapper="col-span-2"
                  required
                />
              </div>
            </WapperField>

            {/* Thông tin công ty */}
            <WapperField label="Thông tin công ty">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <InputField
                  name="company.name"
                  label="Công ty"
                  placeholder="Nhập tên công ty"
                  formik={formik}
                />
                <InputField
                  name="company.position"
                  label="Chức vụ"
                  placeholder="CEO, Manager, Developer..."
                  formik={formik}
                />
                <SelectField
                  name="company.industry"
                  label="Ngành nghề"
                  formik={formik}
                  options={[
                    { label: 'Công nghệ thông tin', value: 'it' },
                    { label: 'Tài chính - Ngân hàng', value: 'finance' },
                    { label: 'Y tế - Sức khỏe', value: 'healthcare' },
                    { label: 'Giáo dục', value: 'education' },
                    { label: 'Bán lẻ', value: 'retail' },
                    { label: 'Sản xuất', value: 'manufacturing' },
                    { label: 'Bất động sản', value: 'realestate' },
                    { label: 'Tư vấn', value: 'consulting' },
                    { label: 'Marketing', value: 'marketing' },
                    { label: 'Vận chuyển - Logistics', value: 'logistics' },
                    { label: 'Khác', value: 'other' },
                  ]}
                />
                <SelectField
                  name="company.size"
                  label="Quy mô công ty"
                  formik={formik}
                  options={[
                    { label: '1-10 nhân viên', value: '1-10' },
                    { label: '11-50 nhân viên', value: '11-50' },
                    { label: '51-200 nhân viên', value: '51-200' },
                    { label: '201-500 nhân viên', value: '201-500' },
                    { label: '501-1000 nhân viên', value: '501-1000' },
                    { label: '1000+ nhân viên', value: '1000+' },
                  ]}
                />
                <InputField
                  name="company.website"
                  label="Website"
                  placeholder="https://domain.com"
                  formik={formik}
                />
                <InputField
                  name="company.address"
                  label="Địa chỉ"
                  placeholder="Địa chỉ công ty"
                  formik={formik}
                />
              </div>
            </WapperField>

            {/* Nguồn lead & Phân công */}
            <WapperField label="Nguồn lead & Phân công">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <SelectField
                  name="source.channel"
                  label="Nguồn"
                  formik={formik}
                  options={[
                    { label: 'Website', value: 'website' },
                    { label: 'Facebook', value: 'facebook' },
                    { label: 'Google Ads', value: 'google_ads' },
                    { label: 'Giới thiệu', value: 'referral' },
                    { label: 'Cold Call', value: 'cold_call' },
                    { label: 'Triển lãm', value: 'exhibition' },
                    { label: 'Email Marketing', value: 'email' },
                    { label: 'Webinar', value: 'webinar' },
                    { label: 'Đối tác', value: 'partner' },
                    { label: 'Khác', value: 'other' },
                  ]}
                />
                <InputField
                  name="source.detail"
                  label="Chi tiết nguồn"
                  placeholder="Landing page cụ thể, campaign..."
                  formik={formik}
                />
                <SelectField
                  name="source.area"
                  label="Khu vực"
                  formik={formik}
                  options={[
                    { label: 'Hà Nội', value: 'hanoi' },
                    { label: 'TP.HCM', value: 'hcmc' },
                    { label: 'Đà Nẵng', value: 'danang' },
                    { label: 'Khác', value: 'other' },
                  ]}
                />
                <SelectField
                  formik={formik}
                  options={workspaceMembersOptions}
                  label="Phân công"
                  name="assigneeId"
                  placeholder={loadingMembers ? 'Đang tải...' : 'Chọn người phụ trách'}
                />
              </div>
            </WapperField>

            {/* Thông tin sản phẩm & Bán hàng */}
            <WapperField label="Thông tin sản phẩm & Bán hàng">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <InputField
                  name="product.name"
                  label="Sản phẩm quan tâm"
                  placeholder="CRM, ERP, Website..."
                  formik={formik}
                />
                <InputField
                  name="product.budget"
                  label="Ngân sách ước tính (VNĐ)"
                  placeholder="50000000"
                  formik={formik}
                />
                <SelectField
                  name="product.timeline"
                  label="Timeline dự kiến"
                  formik={formik}
                  options={[
                    { label: 'Ngay lập tức', value: 'immediate' },
                    { label: 'Trong 1 tháng', value: '1month' },
                    { label: '1-3 tháng', value: '1-3months' },
                    { label: '3-6 tháng', value: '3-6months' },
                    { label: '6-12 tháng', value: '6-12months' },
                    { label: 'Trên 12 tháng', value: '12months+' },
                    { label: 'Chưa xác định', value: 'undefined' },
                  ]}
                />
                <SelectField
                  name="product.priority"
                  label="Độ ưu tiên"
                  formik={formik}
                  options={[
                    { label: 'Cao', value: 'high' },
                    { label: 'Trung bình', value: 'medium' },
                    { label: 'Thấp', value: 'low' },
                  ]}
                />
              </div>
            </WapperField>

            {/* Mạng xã hội & Tùy chọn liên hệ */}
            <WapperField label="Mạng xã hội & Tùy chọn liên hệ">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <InputField
                  name="social.linkedin"
                  label="LinkedIn"
                  placeholder="https://linkedin.com/in/username"
                  formik={formik}
                />
                <InputField
                  name="social.facebook"
                  label="Facebook"
                  placeholder="https://facebook.com/username"
                  formik={formik}
                />
                <SelectField
                  name="social.preferredContact"
                  label="Phương thức liên hệ ưa thích"
                  formik={formik}
                  options={[
                    { label: 'Email', value: 'email' },
                    { label: 'Điện thoại', value: 'phone' },
                    { label: 'WhatsApp', value: 'whatsapp' },
                    { label: 'Gặp trực tiếp', value: 'meeting' },
                  ]}
                />
                <SelectField
                  name="social.preferredTime"
                  label="Thời gian liên hệ tốt nhất"
                  formik={formik}
                  options={[
                    { label: 'Buổi sáng (8-12h)', value: 'morning' },
                    { label: 'Buổi chiều (13-17h)', value: 'afternoon' },
                    { label: 'Buổi tối (18-20h)', value: 'evening' },
                    { label: 'Bất cứ lúc nào', value: 'anytime' },
                  ]}
                />
              </div>
            </WapperField>

            {/* Mô tả & Ghi chú */}
            <WapperField label="Mô tả & Ghi chú">
              <div className="space-y-4 mt-5">
                <TextAreaField
                  name="description"
                  label="Nội dung quan tâm"
                  placeholder="Mô tả nhu cầu, yêu cầu của khách hàng..."
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
                <TextAreaField
                  name="note"
                  label="Ghi chú"
                  placeholder="Ghi chú thêm về lead này..."
                  value={formik.values.note}
                  onChange={formik.handleChange}
                />
              </div>
            </WapperField>
          </form>
        </DialogBody>
        <DialogFooter>
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              onClick={handleClose}
            >
              Hủy
            </Button>
            <Button
              type="submit"
              className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Thêm Lead
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalAddLead;
