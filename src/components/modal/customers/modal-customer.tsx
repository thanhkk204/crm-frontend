/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable style/indent */
'use client';
import type { IModalDefaultProps } from '@/types/default';
import { SelectField } from '@/components/custom-fields/select-field';

import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import { DialogContent, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import { useCompaniesSelectSearch } from '@/hooks/companies/use-companies-select-search';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useFormik } from 'formik';
import { useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalCustomerProps = {
  onSuccess?: () => void;
  customer?: any; // Customer data for edit mode
  isEdit?: boolean; // Flag to determine if it's edit mode
} & IModalDefaultProps;

// Schema validation cho customer theo cấu trúc Person đầy đủ
const customerSchema = z.object({
  firstName: z.string().min(1, 'Họ không được để trống'),
  lastName: z.string().min(1, 'Tên không được để trống'),
  primaryPhone: z.string().min(1, 'Số điện thoại không được để trống'),
  primaryEmail: z.string().email('Email không hợp lệ').optional().or(z.literal('')),
  jobTitle: z.string().optional(),
  city: z.string().optional(),
  avatarUrl: z.string().url('URL không hợp lệ').optional().or(z.literal('')),
  companyId: z.string().optional(), // Company association field
});

type CustomerFormValues = z.infer<typeof customerSchema>;

export function ModalCustomer({ open, onClose, onSuccess, customer, isEdit = false }: ModalCustomerProps) {
  // Hook để tạo customer mới
  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Person,
  });

  // Hook để update customer
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Person,
  });

  const [mutateCreateRecord, { loading: createLoading }] = useMutation(createOneRecordMutation);
  const [mutateUpdateRecord, { loading: updateLoading }] = useMutation(updateOneRecordMutation);

  const loading = createLoading || updateLoading;

  // Hook to fetch companies for dropdown with server-side search & pagination
  const { options: companyOptions, loading: companiesLoading, setSearchTerm, loadMore } = useCompaniesSelectSearch({
    pageSize: 100,
    minChars: 2,
    selectedCompanyId: customer?.companyId || customer?.company?.id,
    initialFetch: true,
    initialLimit: 1000,
    resetKey: `${open}-${customer?.id ?? 'new'}`,
  });

  // Form validation và submit
  const formik = useFormik<CustomerFormValues>({
    initialValues: {
      firstName: customer?.name?.firstName || customer?.firstName || '',
      lastName: customer?.name?.lastName || customer?.lastName || '',
      primaryPhone: customer?.phones?.primaryPhoneNumber || customer?.primaryPhone || customer?.phone || '',
      primaryEmail: customer?.emails?.primaryEmail || customer?.email || '',

      jobTitle: customer?.jobTitle || customer?.job || '',
      city: customer?.city || '',
      avatarUrl: customer?.avatarUrl || customer?.avatar || '',
      companyId: customer?.companyId || customer?.company?.id || '',
    },
    enableReinitialize: true, // Cho phép reinitialize khi customer data thay đổi
    validationSchema: toFormikValidationSchema(customerSchema),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (isEdit && customer?.id) {
          // Update existing customer
          await mutateUpdateRecord({
            variables: {
              idToUpdate: customer.id,
              input: {
                name: {
                  firstName: values.firstName,
                  lastName: values.lastName,
                },
                ...(values.primaryPhone && {
                  phones: {
                    primaryPhoneNumber: values.primaryPhone,
                    primaryPhoneCountryCode: 'VN',
                    primaryPhoneCallingCode: '+84',
                    additionalPhones: [],
                  },
                }),
                ...(values.primaryEmail
                  ? {
                    emails: {
                      primaryEmail: values.primaryEmail,
                    },
                  }
                  : {}),
                ...(values.jobTitle && { jobTitle: values.jobTitle }),
                ...(values.city && { city: values.city }),
                ...(values.avatarUrl && { avatarUrl: values.avatarUrl }),
                ...(values.companyId && { companyId: values.companyId }),
              },
            },
          });

          toast.success('Cập nhật khách hàng thành công!');
        } else {
          // Create new customer
          const input: any = {
            id: uuidv4(),
            name: {
              firstName: values.firstName,
              lastName: values.lastName,
            },
            position: 1,
          };

          if (values.primaryPhone) {
            input.phones = {
              primaryPhoneNumber: values.primaryPhone,
              primaryPhoneCountryCode: 'VN',
              primaryPhoneCallingCode: '+84',
              additionalPhones: [],
            };
          }

          if (values.primaryEmail) {
            input.emails = {
              primaryEmail: values.primaryEmail,
            };
          }

          if (values.jobTitle) {
            input.jobTitle = values.jobTitle;
          }

          if (values.city) {
            input.city = values.city;
          }

          if (values.avatarUrl) {
            input.avatarUrl = values.avatarUrl;
          }

          if (values.companyId) {
            input.companyId = values.companyId;
          }

          await mutateCreateRecord({
            variables: { input },
          });

          toast.success('Thêm khách hàng thành công!');
        }
        resetForm();
        onSuccess?.();
        onClose?.();
      } catch (error) {
        console.error(`Error ${isEdit ? 'updating' : 'creating'} customer:`, error);
        toast.error(`Có lỗi xảy ra khi ${isEdit ? 'cập nhật' : 'thêm'} khách hàng`);
      }
    },
    validateOnChange: false, // Ngăn validation real-time
    validateOnBlur: true, // Chỉ validate khi blur
  });

  // Force update formik when customer data changes and companies are loaded
  useEffect(() => {
    if (customer && companyOptions.length > 0 && !companiesLoading && isEdit) {
      // Try to get company ID from customer data
      let companyId = customer.companyId || customer.company?.id || '';

      // If we have a company name but no ID, try to find the ID from options
      if (!companyId && customer.companyName) {
        const foundCompany = companyOptions.find(option =>
          option.label === customer.companyName,
        );
        companyId = foundCompany?.value || '';
      }

      // Only update if we have a valid companyId and it's different from current value
      if (companyId && companyId !== formik.values.companyId) {
        formik.setFieldValue('companyId', companyId);
      }
    }
  }, [customer?.id, companyOptions.length, companiesLoading, isEdit]); // Remove formik from dependencies

  const handleClose = useCallback(() => {
    formik.resetForm();
    onClose?.();
  }, [onClose]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose} modal={false}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto p-6">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {isEdit ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng mới'}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-1">
              {isEdit
                ? 'Cập nhật thông tin khách hàng'
                : 'Tạo hồ sơ khách hàng mới để theo dõi và quản lý thông tin liên hệ'}
            </p>
          </div>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-5 mt-6">
          {/* Row 1: Thông tin cơ bản - Họ và Tên */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm font-medium">
                Họ
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="firstName"
                name="firstName"
                placeholder="Nguyễn"
                formik={formik}
                label=""
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm font-medium">
                Tên
                <span className="text-red-500 ml-1">*</span>
              </Label>
              <InputField
                id="lastName"
                name="lastName"
                placeholder="Văn An"
                formik={formik}
                label=""
              />
            </div>
          </div>

          {/* Row 2: Số điện thoại */}
          <div className="space-y-2">
            <Label htmlFor="primaryPhone" className="text-sm font-medium">
              Số điện thoại
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <InputField
              id="primaryPhone"
              name="primaryPhone"
              placeholder="0987654321"
              formik={formik}
              label=""
            />
          </div>

          {/* Row 3.1: Email chính */}
          <div className="space-y-2">
            <Label htmlFor="primaryEmail" className="text-sm font-medium">
              Email chính
            </Label>
            <InputField
              id="primaryEmail"
              name="primaryEmail"
              type="email"
              placeholder="email@company.com"
              formik={formik}
              label=""
            />
          </div>

          {/* Row 3: Công ty */}
          <div className="space-y-2">
            <Label htmlFor="companyId" className="text-sm font-medium">
              Công ty
            </Label>
            <SelectField
              key={`company-select-${customer?.id || 'new'}`}
              name="companyId"
              placeholder="Chọn công ty..."
              options={companyOptions}
              formik={formik}
              selected={formik.values.companyId || ''}
              onChangeSelected={(value) => {
                formik.setFieldValue('companyId', value || '');
              }}
              label=""
              disabled={companiesLoading}
              placeholderInput={companiesLoading ? 'Đang tải...' : 'Tìm kiếm công ty...'}
              handleFilter={(value) => {
                // Enforce min 2 chars per requirement; empty resets results
                setSearchTerm?.(value && value.trim().length >= 2 ? value : '');
              }}
              handleScrollPagination={() => {
                // Infinite scroll fetch more
                loadMore?.();
              }}
              renderValue={(selectedOption) => {
                if (!selectedOption) {
                  return 'Chọn công ty...';
                }
                return selectedOption.label;
              }}
            />
          </div>

          {/* Row 4: Công việc và Thành phố */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="jobTitle" className="text-sm font-medium">
                Chức vụ
              </Label>
              <InputField
                id="jobTitle"
                name="jobTitle"
                placeholder="Senior Software Engineer"
                formik={formik}
                label=""
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm font-medium">
                Thành phố
              </Label>
              <InputField
                id="city"
                name="city"
                placeholder="Ho Chi Minh City"
                formik={formik}
                label=""
              />
            </div>
          </div>

          {/* Row 5: Avatar URL */}
          <div className="space-y-2">
            <Label htmlFor="avatarUrl" className="text-sm font-medium">
              URL Ảnh đại diện
            </Label>
            <InputField
              id="avatarUrl"
              name="avatarUrl"
              type="url"
              placeholder="https://example.com/avatar.jpg"
              formik={formik}
              label=""
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="px-6"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={loading || !formik.values.firstName || !formik.values.lastName || !formik.values.primaryPhone}
              className="bg-blue-600 hover:bg-blue-700 px-6"
            >
              {loading
                ? (isEdit ? 'Đang cập nhật...' : 'Đang tạo...')
                : (isEdit ? 'Cập nhật khách hàng' : 'Tạo khách hàng')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </NonModalDialog>
  );
}
