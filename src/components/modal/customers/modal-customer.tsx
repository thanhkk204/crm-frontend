/* eslint-disable style/indent */
/* eslint-disable react-hooks/exhaustive-deps */

'use client';
import type { IModalDefaultProps } from '@/types/default';

import type { IOptionSelect } from '@/types/fields';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextareaDebouncedField from '@/components/custom-fields/text-field/textarea-debounced-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import TextTitle from '@/components/design/text-title';
import SelectScrollProduct from '@/components/selects-scroll/select-scroll-product';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,

  DialogHeader,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { optionsCompanySize, optionsGender, optionsProfession } from '@/configs/options/default';
import { use_CreateOneOrderMutation } from '@/generated/graphql';
import { useCompaniesSelectSearch } from '@/hooks/companies/use-companies-select-search';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { cn } from '@/utils/cn';
import { useMutation } from '@apollo/client';
import { DialogTitle } from '@radix-ui/react-dialog';
import { useFormik } from 'formik';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { IoMdTrash } from 'react-icons/io';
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
  firstName: z.string({
    required_error: 'Họ không được để trống',
  }),
  lastName: z.string({
    required_error: 'Tên không được để trống',
  }),
  primaryPhone: z.string({
    required_error: 'Số điện thoại không được để trống',
  }),
  primaryEmail: z
    .string({
      message: 'Email không hợp lệ',
    })
    .email({
      message: 'Email không hợp lệ',
    }),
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

type CustomerFormValues = z.infer<typeof customerSchema> & {
  dueDate?: Date;
};

type IOrderItem = {
  productId?: string;
  note?: string;
  quantity?: number;
  nameProduct?: string;
};

type IValueChange = { key: keyof IOrderItem; value: any };

export function ModalCustomer({
  open,
  onClose,
  onSuccess,
  customer,
  isEdit = false,
}: ModalCustomerProps) {
  const [orders, setOrders] = useState<IOrderItem[]>([]);
  const [createOneOrder] = use_CreateOneOrderMutation();
  const selectedProduct = useMemo(() => (orders ?? [])?.map(order => order?.productId), [orders]);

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
    onSubmit: async ({ dueDate, ...values }, { resetForm }) => {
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
            onCompleted: (data) => {
              const customerId = data?.createPerson?.id ?? '';
              if (selectedProduct?.length > 0) {
                const newDueDate = dueDate ? new Date(dueDate) : new Date();
                createOneOrder({
                  variables: {
                    data: {
                      dueDate: newDueDate?.toISOString(),
                      customerId,
                      productItems: (orders ?? [])?.map(item => ({
                        productId: item?.productId ?? '',
                        note: item?.note ?? '',
                        quantity: Number(item?.quantity ?? 0),
                      })),
                    },
                  },
                });
              }
            },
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

  const handleChange = useCallback((index: number, values: IValueChange[] = []) => {
    setOrders((prev) => {
      const newPrev = [...prev];
      values?.forEach(({ key, value }) => {
        (newPrev[index] as IOrderItem)[key] = value;
      });
      return newPrev;
    });
  }, []);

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
      <DialogContent size="4xl">
        {/* className="flex flex-row items-center justify-between space-y-0" */}
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {isEdit ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng mới'}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Cập nhật thông tin khách hàng'
              : 'Nhập thông tin chi tiết khách hàng'}
          </DialogDescription>
          {/* <div className="flex items-center gap-3">
            <LuUserRoundPlus size={20} color="blue" />
            <div>
              <DialogTitle className="text-xl font-bold">
                {isEdit ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng mới'}
              </DialogTitle>
              <DialogDescription>
                {isEdit
                  ? 'Cập nhật thông tin khách hàng'
                  : 'Nhập thông tin chi tiết khách hàng'}
              </DialogDescription>
            </div>
          </div> */}
        </DialogHeader>
        <DialogBody>
          <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <TextTitle className="text-base">
                  🏷️ Thông tin cơ bản
                </TextTitle>

                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    name="firstName"
                    placeholder="Nguyễn"
                    label="Họ"
                    formik={formik}
                    required
                  />

                  <InputField
                    name="lastName"
                    placeholder="Văn An"
                    label="Tên"
                    formik={formik}
                    required
                  />
                </div>

                <InputField
                  id="primaryEmail"
                  name="primaryEmail"
                  type="email"
                  placeholder="email@company.com"
                  label="Email"
                  formik={formik}
                  required
                />

                <InputField
                  id="primaryPhone"
                  name="primaryPhone"
                  placeholder="0987654321"
                  formik={formik}
                  label="Số điện thoại"
                  required
                />

                <InputField
                  id="companyName"
                  name="companyName"
                  placeholder="Nhập tên công ty..."
                  label="Tên công ty"
                  formik={formik}
                />

                <InputField
                  id="jobTitle"
                  name="jobTitle"
                  placeholder="Senior Software Engineer"
                  label="Chức vụ"
                  formik={formik}
                />

                <div className="grid grid-cols-2 gap-4">
                  <SelectField
                    name="gender"
                    placeholder="Chọn giới tính"
                    options={optionsGender}
                    formik={formik}
                    label="Giới tính"
                  />

                  <DatePickerV2Field
                    placeholder="Chọn ngày sinh"
                    label="Ngày sinh"
                    selected={formik?.values?.birthday ? new Date(formik?.values?.birthday) : undefined}
                    onSelect={(date) => {
                      formik?.setFieldValue('birthday', date?.toISOString());
                    }}
                    hiddenTime
                  />
                </div>
              </div>

              {/* Business Information */}
              <div className="space-y-4">
                <TextTitle className="text-base">
                  🏢 Thông tin doanh nghiệp
                </TextTitle>

                <SelectField
                  name="profession"
                  placeholder="Chọn ngành nghề"
                  options={optionsProfession}
                  formik={formik}
                  label="Ngành nghề"
                />

                <SelectField
                  name="companySize"
                  placeholder="Chọn quy mô công ty"
                  options={optionsCompanySize}
                  formik={formik}
                  label="Quy mô công ty"
                />

                <SelectField
                  name="status"
                  placeholder="Chọn trạng thái"
                  options={[
                    { value: 'active', label: 'Hoạt động' },
                    { value: 'inactive', label: 'Không hoạt động' },
                    { value: 'at-risk', label: 'Có rủi ro' },
                    { value: 'vip', label: 'VIP' },
                  ]}
                  label="Trạng thái"
                  formik={formik}
                />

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
                  label="Kênh liên lạc ưa thích"
                />
              </div>

              {/* Address Information */}
              <div className="md:col-span-2 space-y-4">
                <TextTitle className="text-base">
                  📍 Thông tin địa chỉ
                </TextTitle>

                <InputField
                  name="address"
                  placeholder="123 Phường XYZ"
                  label="Địa chỉ"
                  formik={formik}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    id="city"
                    name="city"
                    placeholder="Ho Chi Minh City"
                    label="Thành phố"
                    formik={formik}
                  />

                  <InputField
                    name="postalCode"
                    placeholder="100000"
                    label="Mã bưu điện"
                    formik={formik}
                  />
                </div>
              </div>

              {/* Additional Information */}
              <div className="md:col-span-2 space-y-4">
                <TextTitle className="text-base">
                  📝 Thông tin bổ sung
                </TextTitle>

                <TextAreaField
                  name="notes"
                  rows={3}
                  placeholder="Ghi chú về khách hàng..."
                  label="Ghi chú"
                  formik={formik}
                />

                <div className="flex items-center space-x-6">
                  <CheckboxField
                    name="emailMarketing"
                    value={true}
                    label="Đồng ý nhận email marketing"
                    formik={formik}
                  />

                  <CheckboxField
                    name="smsMarketing"
                    value={true}
                    label="Đồng ý nhận SMS"
                    formik={formik}
                  />
                </div>
              </div>

              <div className="space-y-5 col-span-2">
                <div className="flex items-center justify-between gap-3">
                  <TextTitle className="text-base">
                    📦 Đơn hàng
                  </TextTitle>
                  <Button
                    size="sm"
                    onClick={() => setOrders(prev => ([...prev, { productId: '', note: '', quantity: 0 }]))}
                  >
                    Thêm mới
                  </Button>
                </div>

                <DatePickerV2Field
                  selected={formik?.values?.dueDate}
                  placeholder="Chọn thời hạn thanh toán"
                  label="Thời hạn thanh toán"
                  onSelect={(seleted) => {
                    formik?.setFieldValue('dueDate', seleted);
                  }}
                />

                <div className="space-y-3">
                  {orders?.map((order, index) => {
                    const productId = order?.productId;
                    return (
                      <div
                        key={productId || index}
                        className={cn('grid grid-cols-2 gap-4', index > 0 && 'border-t pt-4')}
                      >
                        <div className="flex items-end col-span-2 gap-4 pr-4">
                          <SelectScrollProduct
                            placeholder="Chọn sản phẩm"
                            label="Sản phẩm"
                            disabledKeys={selectedProduct}
                            selected={productId}
                            classWapper="flex-1"
                            onChangeSelected={(selected, originValue) => {
                              handleChange(index, [
                                { key: 'productId', value: selected },
                                { key: 'nameProduct', value: (originValue as IOptionSelect)?.label ?? '' },
                              ]);
                            }}
                          />

                          <InputDebouncedField
                            type="number"
                            label="Số lượng"
                            placeholder="0"
                            min={1}
                            classWapper="flex-1"
                            onValueChange={(value) => {
                              handleChange(index, [
                                { key: 'quantity', value },
                              ]);
                            }}
                          />

                          <IoMdTrash
                            size={25}
                            className="text-red-500 cursor-pointer"
                            onClick={() => {
                              setOrders((prev) => {
                                return prev?.filter((_, indexItem) => indexItem !== index);
                              });
                            }}
                          />
                        </div>

                        <TextareaDebouncedField
                          placeholder="Nhập ghi chú"
                          label="Ghi chú"
                          classWapper="col-span-2"
                          onValueChange={(value) => {
                            handleChange(index, [{
                              key: 'note',
                              value,
                            }]);
                          }}
                        />
                      </div>
                    );
                  })}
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
