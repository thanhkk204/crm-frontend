/* eslint-disable react-hooks/exhaustive-deps */
import type {
  CreateOneLeadReq,
  Lead,
  LeadUpdateInput,
} from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollCity from '@/components/selects-scroll/select-scoll-city';
import SelectSourceLead from '@/components/selects-scroll/select-scoll-source-lead';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import {
  LeadPriorityEnum,
  LeadSource,
  LeadStatus,
  useCreateOneLeadMutation,
  useFindManyWorkspaceMembersQuery,
  useUpdateLeadMutation,
} from '@/generated/graphql';
import { useProductsSelectSearch } from '@/hooks/products/use-products-select-search';

import { useFormik } from 'formik';
import { useEffect, useId } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalLeadProps = {
  lead?: Lead;
  reload?: () => void;
} & IModalDefaultProps;

// Form values interface (khác với CreateOneLeadReq ở tags field)
type LeadFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  jobTitle?: string;
  expectedValue?: number;
  notes?: string;
  provinceId?: string;
  source?: LeadSource;
  status?: LeadStatus;
  priority?: LeadPriorityEnum;
  assigneeId?: string;
  tags?: string[]; // Array of tag values
  productIds?: string[]; // Array of product IDs
  content?: string;
  description?: string;
  leadScore?: number;
  // position?: number; // Bỏ trường position
  avatarUrl?: string;
  assignedAt?: string;
};

const validateLeadSchema = z.object({
  firstName: z.string({
    required_error: 'Họ và tên đệm không được để trống',
  }).min(1, 'Họ và tên đệm không được để trống'),
  lastName: z.string({
    required_error: 'Tên không được để trống',
  }).min(1, 'Tên không được để trống'),
  email: z.string({
    required_error: 'Email không được để trống',
  }).email('Email không hợp lệ'),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
  expectedValue: z.number().optional(),
  notes: z.string().optional(),
  provinceId: z.string().optional(),
  source: z.nativeEnum(LeadSource).optional(),
  status: z.nativeEnum(LeadStatus).optional(),
  priority: z.nativeEnum(LeadPriorityEnum).optional(),
  assigneeId: z.string().optional(),
  tags: z.array(z.string()).optional(), // Array of tag values
  // productIds: z.array(z.string()).optional(), // Tạm thời comment
  content: z.string().optional(),
  description: z.string().optional(),
  leadScore: z.number().optional(),
  position: z.number().optional(),
  avatarUrl: z.string().optional(),
  assignedAt: z.string().optional(),
});

const ModalLead: FC<ModalLeadProps> = ({ open, onClose, lead, reload }) => {
  const [createLead, { loading: loadingCreate }] = useCreateOneLeadMutation();
  const [updateLead, { loading: loadingUpdate }] = useUpdateLeadMutation();

  // Sử dụng dynamic import để load hook workspace members
  const { data: workspaceMembersData, loading: loadingMembers } = useFindManyWorkspaceMembersQuery();

  // Import hook products
  const { productOptions, loading: loadingProducts } = useProductsSelectSearch();

  // Xử lý data workspace members thành options
  const workspaceMembersOptions = workspaceMembersData?.workspaceMembers?.edges?.map((edge: any) => ({
    label: `${edge.node.name.firstName} ${edge.node.name.lastName}`,
    value: edge.node.id,
  })) || [];

  const isLoading = loadingCreate || loadingUpdate;
  const formId = useId();

  const formik = useFormik<LeadFormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      jobTitle: '',
      expectedValue: 0,
      notes: '',
      provinceId: '',
      source: undefined,
      status: undefined,
      priority: undefined,
      assigneeId: '',
      tags: [], // Array of tag values
      productIds: [], // Array of product IDs
      content: '',
      description: '',
      leadScore: 0,
      // position: 0, // Bỏ trường position
      avatarUrl: '',
      assignedAt: undefined,
    },
    validationSchema: toFormikValidationSchema(validateLeadSchema),
    onSubmit: (values, { resetForm }) => {
      // Convert form values to API format - chỉ gửi các trường có giá trị
      const apiValues: CreateOneLeadReq = {
        // Required fields
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,

        // Optional fields - chỉ gửi nếu có giá trị
        ...(values.phone && values.phone.trim() !== '' && { phone: values.phone }),
        ...(values.jobTitle && values.jobTitle.trim() !== '' && { jobTitle: values.jobTitle }),
        ...(values.provinceId && values.provinceId.trim() !== '' && { provinceId: values.provinceId }),
        ...(values.source && { source: values.source }),
        ...(values.status && { status: values.status }),
        ...(values.priority && { priority: values.priority }),
        ...(values.expectedValue && values.expectedValue > 0 && { expectedValue: values.expectedValue }),
        ...(values.leadScore && values.leadScore > 0 && { leadScore: values.leadScore }),
        ...(values.notes && values.notes.trim() !== '' && { notes: values.notes }),
        ...(values.description && values.description.trim() !== '' && { description: values.description }),
        ...(values.content && values.content.trim() !== '' && { content: values.content }),
        ...(values.avatarUrl && values.avatarUrl.trim() !== '' && { avatarUrl: values.avatarUrl }),
        ...(values.assigneeId && values.assigneeId.trim() !== '' && { assigneeId: values.assigneeId }),
        ...(values.assignedAt && { assignedAt: values.assignedAt }),
        ...(values.tags && values.tags.length > 0 && { tags: values.tags }),
        ...(values.productIds && values.productIds.length > 0 && { productIds: values.productIds }),
      };

      if (lead) {
        // Cast values to LeadUpdateInput since the enum values are compatible
        // The main difference is LeadSource vs LeadSourceEnum and LeadStatus vs LeadStatusEnum
        // but they have the same string values
        updateLead({
          variables: {
            data: apiValues as LeadUpdateInput,
            updateLeadId: lead?.id,
          },
          onCompleted: () => {
            toast.success('Cập nhật lead thành công!', {
              duration: 5000,
            });
            onClose?.();
            reload?.();
          },
          onError: (error) => {
            toast.error(`Lỗi khi cập nhật lead: ${error.message}`);
          },
        });
        return;
      }
      createLead({
        variables: {
          createOneLeadArgs: apiValues,
        },
        onCompleted: () => {
          toast.success('Thêm lead thành công!');
          onClose?.();
          reload?.();
          resetForm();
        },
        onError: (error) => {
          toast.error(`Lỗi khi thêm lead: ${error.message}`);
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
        firstName: lead?.firstName ?? '',
        lastName: lead?.lastName ?? '',
        email: lead?.email ?? '',
        phone: lead?.phone ?? '',
        expectedValue: lead?.expectedValue ?? 0,
        jobTitle: lead?.jobTitle ?? '',
        notes: lead?.notes ?? '',
        provinceId: lead?.provinceId ?? '',
        source: lead?.source as unknown as LeadSource,
        status: lead?.status as unknown as LeadStatus,
        priority: lead?.priority ?? undefined,
        assigneeId: lead?.assigneeId ?? '',
        tags: lead?.tags?.filter(Boolean).map(String) ?? [],
        productIds: lead?.productLeads?.edges?.map((edge: any) => edge.node.id) ?? [],
        content: lead?.content ?? '',
        description: lead?.description ?? '',
        leadScore: lead?.leadScore ?? 0,
        // position: lead?.position ?? 0, // Bỏ trường position
        avatarUrl: lead?.avatarUrl ?? '',
        assignedAt: lead?.assignedAt ?? undefined,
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
            className="grid grid-cols-2 gap-5"
          >
            <InputField
              name="firstName"
              placeholder="Nhập họ và tên đệm"
              formik={formik}
              label="Họ và tên đệm"
              required
            />
            <InputField
              name="lastName"
              placeholder="Nhập tên"
              formik={formik}
              label="Tên"
              required
            />
            <InputField
              name="email"
              placeholder="Nhập email"
              formik={formik}
              label="Email"
            />
            <InputField
              name="phone"
              placeholder="Nhập số điện thoại"
              formik={formik}
              label="Số điện thoại"
            />

            <InputField
              name="jobTitle"
              placeholder="Nhập tên công việc"
              formik={formik}
              label="Tên công việc"
            />

            <SelectScrollCity
              name="provinceId"
              placeholder="Nhập khu vực"
              formik={formik}
              label="Khu vực"
            />

            <SelectSourceLead
              name="source"
              formik={formik}
              label="Nguồn"
              placeholder="Chọn nguồn"
            />

            <SelectField
              formik={formik}
              options={[
                { label: 'Mới', value: LeadStatus.NEW },
                { label: 'Đã liên hệ', value: LeadStatus.CONTACTED },
                { label: 'Đã xác thực', value: LeadStatus.QUALIFIED },
                { label: 'Tiềm năng', value: LeadStatus.POTENTIAL },
                { label: 'Đã chuyển đổi', value: LeadStatus.CONVERTED },
                { label: 'Không quan tâm', value: LeadStatus.NOT_INTERESTED },
              ]}
              label="Trạng thái"
              name="status"
              placeholder="Chọn trạng thái"
            />

            <SelectField
              formik={formik}
              options={[
                { label: 'Thấp', value: LeadPriorityEnum.LOW },
                { label: 'Trung bình', value: LeadPriorityEnum.MEDIUM },
                { label: 'Cao', value: LeadPriorityEnum.HIGH },
                { label: 'Gấp', value: LeadPriorityEnum.URGENT },
              ]}
              label="Mức độ ưu tiên"
              name="priority"
              placeholder="Chọn mức độ ưu tiên"
            />

            <InputField
              name="expectedValue"
              label="Giá trị dự kiến"
              placeholder="0"
              formik={formik}
              type="number"
            />

            <SelectField
              formik={formik}
              options={workspaceMembersOptions}
              label="Phân công"
              name="assigneeId"
              placeholder={loadingMembers ? 'Đang tải...' : 'Chọn người phụ trách'}
            />

            <InputField
              name="leadScore"
              label="Điểm Lead"
              placeholder="0"
              formik={formik}
              type="number"
            />

            <SelectField
              formik={formik}
              options={[
                { label: 'Theo dõi', value: 'FOLLOW_UP' },
                { label: 'Nóng', value: 'HOT' },
                { label: 'Đã xác thực', value: 'QUALIFIED' },
                { label: 'Gấp', value: 'URGENT' },
                { label: 'VIP', value: 'VIP' },
              ]}
              label="Tags"
              name="tags"
              placeholder="Chọn tags"
              isMulti
            />

            <SelectField
              formik={formik}
              options={productOptions}
              label="Sản phẩm quan tâm"
              name="productIds"
              placeholder={loadingProducts ? 'Đang tải...' : 'Chọn sản phẩm quan tâm'}
              isMulti
            />

            <TextAreaField
              name="description"
              formik={formik}
              placeholder="Nhập mô tả"
              classWapper="col-span-2"
              label="Mô tả"
            />

            <TextAreaField
              name="content"
              formik={formik}
              placeholder="Nhập nội dung"
              classWapper="col-span-2"
              label="Nội dung"
            />

            <TextAreaField
              name="notes"
              formik={formik}
              placeholder="Nhập ghi chú"
              classWapper="col-span-2"
              label="Ghi chú"
            />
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
