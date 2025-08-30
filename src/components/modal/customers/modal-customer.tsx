/* eslint-disable react-hooks/exhaustive-deps */

'use client';
import type { IModalDefaultProps } from '@/types/default';

import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import { useCompaniesSelectSearch } from '@/hooks/companies/use-companies-select-search';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { DialogTitle } from '@radix-ui/react-dialog';
import { useFormik } from 'formik';
import { useCallback, useEffect } from 'react';
import { LuUserRoundPlus } from 'react-icons/lu';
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
  primaryEmail: z
    .string()
    .email('Email không hợp lệ')
    .optional()
    .or(z.literal('')),
  jobTitle: z.string().optional(),
  city: z.string().optional(),
  avatarUrl: z.string().url('URL không hợp lệ').optional().or(z.literal('')),
  // Các trường bổ sung
  gender: z.string().optional(),
  companyName: z.string().optional(),
  profession: z.string().optional(),
  companySize: z.string().optional(),
  status: z.string().optional(),
  favorCommunicationChannel: z.string().optional(),
  address: z.string().optional(),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  emailMarketing: z.boolean().optional(),
  smsMarketing: z.boolean().optional(),
  birthday: z.string().optional(),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

export function ModalCustomer({
  open,
  onClose,
  onSuccess,
  customer,
  isEdit = false,
}: ModalCustomerProps) {
  // Hook để tạo customer mới
  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Person,
  });

  // Hook để update customer
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Person,
  });

  const [mutateCreateRecord, { loading: createLoading }] = useMutation(
    createOneRecordMutation,
  );
  const [mutateUpdateRecord, { loading: updateLoading }] = useMutation(
    updateOneRecordMutation,
  );

  const loading = createLoading || updateLoading;

  // Hook to fetch companies for dropdown with server-side search & pagination
  const { options: companyOptions, loading: companiesLoading }
    = useCompaniesSelectSearch({
      pageSize: 100,
      minChars: 2,
      initialFetch: true,
      initialLimit: 1000,
      resetKey: `${open}-${customer?.id ?? 'new'}`,
    });

  // Form validation và submit
  const formik = useFormik<CustomerFormValues>({
    initialValues: {
      firstName: customer?.name?.firstName || customer?.firstName || '',
      lastName: customer?.name?.lastName || customer?.lastName || '',
      primaryPhone:
        customer?.phones?.primaryPhoneNumber
        || customer?.primaryPhone
        || customer?.primaryPhoneNumber
        || '',
      primaryEmail: customer?.emails?.primaryEmail || customer?.email || '',
      jobTitle: customer?.jobTitle || customer?.job || '',
      city: customer?.city || '',
      avatarUrl: customer?.avatarUrl || customer?.avatar || '',
      // Các trường bổ sung
      gender: customer?.gender || '',
      companyName: customer?.companyName || '',
      profession: customer?.profession || '',
      companySize: customer?.companySize || 'small',
      status: customer?.status || 'active',
      favorCommunicationChannel: customer?.favorCommunicationChannel || 'email',
      address: customer?.address || '',
      postalCode: customer?.postalCode || '',
      notes: customer?.notes || '',
      emailMarketing: customer?.emailMarketing || false,
      smsMarketing: customer?.smsMarketing || false,
      birthday: customer?.birthday || '',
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

          if (values.companyName) {
            input.companyName = values.companyName;
          }
          if (values.gender) {
            input.gender = values.gender;
          }
          if (values.profession) {
            input.profession = values.profession;
          }
          if (values.companySize) {
            input.companySize = values.companySize;
          }
          if (values.status) {
            input.status = values.status;
          }
          if (values.favorCommunicationChannel) {
            input.favorCommunicationChannel = values.favorCommunicationChannel;
          }
          if (values.address) {
            input.address = values.address;
          }
          if (values.postalCode) {
            input.zipCode = values.postalCode;
          }
          if (values.notes) {
            input.notes = values.notes;
          }
          if (values.emailMarketing !== undefined) {
            input.receiveEmailMarketing = values.emailMarketing;
          }
          if (values.smsMarketing !== undefined) {
            input.receiveSMSMarketing = values.smsMarketing;
          }
          if (values.birthday) {
            input.birthday = values.birthday;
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
        console.error(
          `Error ${isEdit ? 'updating' : 'creating'} customer:`,
          error,
        );
        toast.error(
          `Có lỗi xảy ra khi ${isEdit ? 'cập nhật' : 'thêm'} khách hàng: ${error}`,
        );
      }
    },
    validateOnChange: false, // Ngăn validation real-time
    validateOnBlur: true, // Chỉ validate khi blur
  });

  // Force update formik when customer data changes and companies are loaded
  useEffect(() => {
    if (customer && companyOptions.length > 0 && !companiesLoading && isEdit) {
      // Try to get company ID from customer data
    }
  }, [customer?.id, companyOptions.length, companiesLoading, isEdit]); // Remove formik from dependencies

  const handleClose = useCallback(() => {
    formik.resetForm();
    onClose?.();
  }, [onClose]);

  const handleSubmit = useCallback(() => {
    formik.submitForm();
  }, [formik]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose} modal={false}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto p-6">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="flex items-center gap-3">
            <LuUserRoundPlus size={20} color="blue" />
            <div>
              <DialogTitle className="text-xl font-bold">
                {isEdit ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng mới'}
              </DialogTitle>
              <p className="text-base text-gray-600 mt-1">
                {isEdit
                  ? 'Cập nhật thông tin khách hàng'
                  : 'Nhập thông tin chi tiết khách hàng'}
              </p>
            </div>
          </div>
        </DialogHeader>
        <DialogBody>
          <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  🏷️ Thông tin cơ bản
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Họ *
                    </Label>
                    <InputField
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                      id="firstName"
                      name="firstName"
                      placeholder="Nguyễn"
                      formik={formik}
                      required
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Tên *
                    </Label>
                    <InputField
                      id="lastName"
                      name="lastName"
                      placeholder="Văn An"
                      formik={formik}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </Label>
                  <InputField
                    id="primaryEmail"
                    name="primaryEmail"
                    type="email"
                    placeholder="email@company.com"
                    formik={formik}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                    required
                  />
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Số điện thoại *
                  </Label>
                  <InputField
                    id="primaryPhone"
                    name="primaryPhone"
                    placeholder="0987654321"
                    formik={formik}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                    required
                  />
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên công ty
                  </Label>
                  <InputField
                    id="companyName"
                    name="companyName"
                    placeholder="Nhập tên công ty..."
                    formik={formik}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                  />
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Chức vụ
                  </Label>
                  <InputField
                    id="jobTitle"
                    name="jobTitle"
                    placeholder="Senior Software Engineer"
                    formik={formik}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Giới tính
                    </Label>
                    <SelectField
                      name="gender"
                      placeholder="Chọn giới tính"
                      options={[
                        { value: 'male', label: 'Nam' },
                        { value: 'female', label: 'Nữ' },
                        { value: 'other', label: 'Khác' },
                      ]}
                      formik={formik}
                      selected={formik.values.gender || ''}
                      onChangeSelected={(value) => {
                        formik.setFieldValue('gender', value || '');
                      }}
                      label=""
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Ngày sinh
                    </Label>
                    <InputField
                      id="birthday"
                      name="birthday"
                      type="date"
                      placeholder="Chọn ngày sinh"
                      formik={formik}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-base"
                    />
                  </div>
                </div>
              </div>

              {/* Business Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  🏢 Thông tin doanh nghiệp
                </h3>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Ngành nghề
                  </Label>
                  <SelectField
                    name="profession"
                    placeholder="Chọn ngành nghề"
                    options={[
                      { value: '', label: 'Chọn ngành nghề' },
                      { value: 'technology', label: 'Công nghệ' },
                      { value: 'finance', label: 'Tài chính' },
                      { value: 'healthcare', label: 'Y tế' },
                      { value: 'retail', label: 'Bán lẻ' },
                      { value: 'manufacturing', label: 'Sản xuất' },
                      { value: 'education', label: 'Giáo dục' },
                      { value: 'real_estate', label: 'Bất động sản' },
                      { value: 'other', label: 'Khác' },
                    ]}
                    formik={formik}
                    selected={formik.values.profession || ''}
                    onChangeSelected={(value) => {
                      formik.setFieldValue('profession', value || '');
                    }}
                    label=""
                  />
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Quy mô công ty
                  </Label>
                  <SelectField
                    name="companySize"
                    placeholder="Chọn quy mô công ty"
                    options={[
                      { value: 'small', label: 'Nhỏ (1-50 nhân viên)' },
                      {
                        value: 'medium',
                        label: 'Trung bình (51-200 nhân viên)',
                      },
                      { value: 'large', label: 'Lớn (201-1000 nhân viên)' },
                      {
                        value: 'enterprise',
                        label: 'Doanh nghiệp (1000+ nhân viên)',
                      },
                    ]}
                    formik={formik}
                    selected={formik.values.companySize || ''}
                    onChangeSelected={(value) => {
                      formik.setFieldValue('companySize', value || '');
                    }}
                    label=""
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng thái
                  </Label>
                  <SelectField
                    name="status"
                    placeholder="Chọn trạng thái"
                    options={[
                      { value: 'active', label: 'Hoạt động' },
                      { value: 'inactive', label: 'Không hoạt động' },
                      { value: 'at-risk', label: 'Có rủi ro' },
                      { value: 'vip', label: 'VIP' },
                    ]}
                    formik={formik}
                    selected={formik.values.status || ''}
                    onChangeSelected={(value) => {
                      formik.setFieldValue('status', value || '');
                    }}
                    label=""
                  />
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Kênh liên lạc ưa thích
                  </Label>
                  <SelectField
                    name="favorCommunicationChannel"
                    placeholder="Chọn kênh liên lạc"
                    options={[
                      { value: 'email', label: 'Email' },
                      { value: 'phone', label: 'Phone' },
                      { value: 'chat', label: 'Chat' },
                      { value: 'in_person', label: 'In Person' },
                      { value: 'social', label: 'Social' },
                    ]}
                    formik={formik}
                    selected={formik.values.favorCommunicationChannel || ''}
                    onChangeSelected={(value) => {
                      formik.setFieldValue(
                        'favorCommunicationChannel',
                        value || '',
                      );
                    }}
                    label=""
                  />
                </div>
              </div>

              {/* Address Information */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  📍 Thông tin địa chỉ
                </h3>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Địa chỉ
                  </Label>
                  <InputField
                    id="address"
                    name="address"
                    placeholder="123 Phường XYZ"
                    formik={formik}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-lg"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Thành phố
                    </Label>
                    <InputField
                      id="city"
                      name="city"
                      placeholder="Ho Chi Minh City"
                      formik={formik}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10 text-base"
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Mã bưu điện
                    </Label>
                    <InputField
                      id="postalCode"
                      name="postalCode"
                      placeholder="100000"
                      formik={formik}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-10"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  📝 Thông tin bổ sung
                </h3>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Ghi chú
                  </Label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ghi chú về khách hàng..."
                    value={formik.values.notes || ''}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </div>

                <div className="flex items-center space-x-6">
                  <Label className="flex items-center">
                    <input
                      id="emailMarketing"
                      name="emailMarketing"
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      checked={formik.values.emailMarketing || false}
                      onChange={formik.handleChange}
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Đồng ý nhận email marketing
                    </span>
                  </Label>
                  <Label className="flex items-center">
                    <input
                      id="smsMarketing"
                      name="smsMarketing"
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      checked={formik.values.smsMarketing || false}
                      onChange={formik.handleChange}
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Đồng ý nhận SMS
                    </span>
                  </Label>
                </div>
              </div>
            </div>
          </form>
        </DialogBody>
        <DialogFooter className="flex justify-between items-center">
          <div className="text-sm text-gray-600">* Các trường bắt buộc</div>
          <div className="flex items-center space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Hủy
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={
                loading
                || !formik.values.firstName
                || !formik.values.lastName
                || !formik.values.primaryPhone
              }
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {loading
                ? isEdit
                  ? 'Đang cập nhật...'
                  : 'Đang tạo...'
                : isEdit
                  ? 'Cập nhật khách hàng'
                  : 'Thêm khách hàng'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
}
