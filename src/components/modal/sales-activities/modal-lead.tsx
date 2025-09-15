/* eslint-disable react-hooks/exhaustive-deps */
import type { FC } from 'react';
import type { CreateOneLeadReq, Lead, LeadSource } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { useFormik } from 'formik';
import { omit } from 'lodash-es';
import { useEffect, useId } from 'react';
import { toast } from 'sonner';
import { toFormikValidationSchema } from 'zod-formik-adapter';

import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import SelectScrollCity from '@/components/selects-scroll/select-scoll-city';
import SelectScrollPriorityLead from '@/components/selects-scroll/select-scoll-priority-lead';
import SelectScrollSourceLead from '@/components/selects-scroll/select-scoll-source-lead';
import SelectScrollMembers from '@/components/selects-scroll/select-scroll-members';
import SelectScrollProduct from '@/components/selects-scroll/select-scroll-product';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import {
  optionsCompanySize,
  optionsIndustry,
  optionsPreferredContactMethod,
  optionsPreferredTime,
  optionsTimeline,
} from '@/configs/options/lead';
import {
  useCreateOneLeadMutation,
  useUpdateOneLeadMutation,
} from '@/generated/graphql';
import { diffObjects } from '@/utils/clients/functions';
import { validateLeadSchema } from '@/validations/lead-schema';

type ModalLeadProps = {
  lead?: Lead;
  reload?: () => void;
} & IModalDefaultProps;

const ModalLead: FC<ModalLeadProps> = ({ open, onClose, lead, reload }) => {
  const [createLead, { loading: loadingCreate }] = useCreateOneLeadMutation();
  const [updateLead, { loading: loadingUpdate }] = useUpdateOneLeadMutation();

  const isLoading = loadingCreate || loadingUpdate;
  const formId = useId();

  const formik = useFormik<CreateOneLeadReq>({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      jobTitle: '',
      expectedValue: 0,
      notes: '',
      provinceId: '',
      source: undefined,
      priority: undefined,
      assigneeId: '',
      tagIds: [], // Array of tag values
      productIds: [], // Array of product IDs
      content: '',
      description: '',
      leadScore: 0,
      avatarUrl: '',
    },
    validationSchema: toFormikValidationSchema(validateLeadSchema),
    onSubmit: ({ assigneeId, provinceId, ...values }, { resetForm }) => {
      const newValues = Object.assign(values, {
        ...(assigneeId && { assigneeId }),
        ...(provinceId && { provinceId }),
      });
      if (lead) {
        const dataUpdate = {
          id: lead?.id,
          ...diffObjects(lead, newValues),
        };

        updateLead({
          variables: {
            input: omit(dataUpdate, [
              'company',
              'facebook',
              'website',
              'linkedin',
              'sourceDetail',
            ]) as any,
          },
          onCompleted: () => {
            toast.success('Cập nhật lead thành công!');
            onClose?.();
            reload?.();
          },
        });
        return;
      }
      createLead({
        variables: {
          createOneLeadArgs: newValues,
        },
        onCompleted: () => {
          toast.success('Thêm lead thành công!');
          onClose?.();
          reload?.();
          resetForm();
        },
      });
    },
  });

  const handleClose = () => {
    onClose?.();
    formik?.resetForm();
  };

  useEffect(() => {
    if (open && lead) {
      formik?.setValues({
        name: lead?.name ?? '',
        email: lead?.email ?? '',
        phone: lead?.phone ?? '',
        jobTitle: lead?.jobTitle ?? '',
        company: lead?.company ?? '',
        address: lead?.address ?? '',
        bestContactTime: lead?.bestContactTime as any,
        companySize: lead?.companySize as any,
        expectedTimeline: lead?.expectedTimeline as any,
        facebook: lead?.facebook ?? '',
        website: lead?.website ?? '',
        industry: lead?.industry as any,
        linkedin: lead?.linkedin ?? '',
        preferredContactMethod: lead?.preferredContactMethod as any,
        sourceDetail: lead?.sourceDetail ?? '',
        expectedValue: lead?.expectedValue ?? 0,
        notes: lead?.notes ?? '',
        provinceId: lead?.provinceId ?? '',
        source: lead?.source as unknown as LeadSource,
        priority: lead?.priority ?? undefined,
        assigneeId: lead?.assigneeId ?? '',
        tagIds: lead?.tags?.filter(Boolean).map(String) ?? [],
        productIds:
          lead?.productLeads?.edges?.map((edge: any) => edge.node.product.id)
          ?? [],
        content: lead?.content ?? '',
        description: lead?.description ?? '',
        leadScore: lead?.leadScore ?? 0,
      });
    }
  }, [open, lead]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {lead ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            lead
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            onSubmit={formik.handleSubmit}
            id={formId}
            className="space-y-6"
          >
            <WapperField label="Thông tin khách hàng">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-4">
                <InputField
                  formik={formik}
                  name="name"
                  label="Tên khách hàng"
                  placeholder="Nhập tên khách hàng"
                  required
                />
                <InputField
                  formik={formik}
                  name="phone"
                  label="Số điện thoại"
                  placeholder="Nhập số điện thoại"
                  required
                />
                <InputField
                  name="email"
                  label="Email"
                  placeholder="Nhập email"
                  formik={formik}
                  classWapper="col-span-2"
                  required
                />
              </div>
            </WapperField>

            <WapperField label="Thông tin công ty">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <InputField
                  name="company"
                  label="Công ty"
                  placeholder="Nhập tên công ty"
                  formik={formik}
                  readOnly={!!lead}
                />
                <InputField
                  name="jobTitle"
                  label="Chức vụ"
                  placeholder="CEO, Manager, Developer..."
                  formik={formik}
                />
                <SelectField
                  name="industry"
                  label="Ngành nghề"
                  formik={formik}
                  options={optionsIndustry}
                  placeholder="Chọn ngành nghề"
                />
                <SelectField
                  name="companySize"
                  label="Quy mô công ty"
                  formik={formik}
                  options={optionsCompanySize}
                  placeholder="Chọn quy mô công ty"
                />
                <InputField
                  name="website"
                  label="Website"
                  placeholder="https://domain.com"
                  formik={formik}
                  readOnly={!!lead}
                />
                <InputField
                  name="address"
                  label="Địa chỉ"
                  placeholder="Địa chỉ công ty"
                  formik={formik}
                />
              </div>
            </WapperField>

            <WapperField label="Nguồn lead & Phân công">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <SelectScrollSourceLead
                  name="source"
                  label="Nguồn"
                  formik={formik}
                  placeholder="Chọn nguồn"
                />
                <InputField
                  name="sourceDetail"
                  label="Chi tiết nguồn"
                  placeholder="Landing page cụ thể, campaign..."
                  formik={formik}
                  readOnly={!!lead}
                />
                <SelectScrollCity
                  name="provinceId"
                  label="Khu vực"
                  placeholder="Chọn khu vực"
                  formik={formik}
                />

                <SelectScrollMembers
                  formik={formik}
                  name="assigneeId"
                  label="Phân công"
                  placeholder="Chọn người phụ trách"
                />
              </div>
            </WapperField>

            <WapperField label="Thông tin sản phẩm & Bán hàng">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <SelectScrollProduct
                  name="productIds"
                  label="Sản phẩm quan tâm"
                  placeholder="Chọn sản phẩm"
                  formik={formik}
                  isMulti
                />

                <InputField
                  name="expectedValue"
                  label="Ngân sách ước tính (VNĐ)"
                  placeholder="50000000"
                  formik={formik}
                  type="number"
                />
                <SelectField
                  name="expectedTimeline"
                  label="Timeline dự kiến"
                  formik={formik}
                  options={optionsTimeline}
                  placeholder="Chọn timeline dự kiến"
                />
                <SelectScrollPriorityLead
                  name="priority"
                  label="Độ ưu tiên"
                  formik={formik}
                  placeholder="Chọn độ ưu tiên"
                />

                <InputField
                  label="Lead Score (0-100)"
                  name="leadScore"
                  type="range"
                  formik={formik}
                  className="h-4 px-0"
                  classWapper="md:col-span-2 [&>div]:flex [&>div]:items-center [&>div]:gap-2"
                  endContent={
                    <div className="w-8">{formik?.values?.leadScore ?? 0}</div>
                  }
                />
              </div>
            </WapperField>

            {/* Mạng xã hội & Tùy chọn liên hệ */}
            <WapperField label="Mạng xã hội & Tùy chọn liên hệ">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-5">
                <InputField
                  name="linkedin"
                  label="LinkedIn"
                  placeholder="https://linkedin.com/in/username"
                  formik={formik}
                  readOnly={!!lead}
                />
                <InputField
                  name="facebook"
                  label="Facebook"
                  placeholder="https://facebook.com/username"
                  formik={formik}
                  readOnly={!!lead}
                />
                <SelectField
                  name="preferredContactMethod"
                  label="Phương thức liên hệ ưa thích"
                  formik={formik}
                  options={optionsPreferredContactMethod}
                  placeholder="Chọn phương thức liên hệ ưu thích"
                />
                <SelectField
                  name="bestContactTime"
                  label="Thời gian liên hệ tốt nhất"
                  formik={formik}
                  options={optionsPreferredTime}
                  placeholder="Chọn thời gian liên hệ tốt nhất"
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
                  formik={formik}
                />
                <TextAreaField
                  name="notes"
                  label="Ghi chú"
                  placeholder="Ghi chú thêm về lead này..."
                  formik={formik}
                />
              </div>
            </WapperField>
          </form>
        </DialogBody>

        <DialogControl
          handleClose={handleClose}
          formId={formId}
          isLoading={isLoading}
          isUpdateText={!!lead}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalLead;
