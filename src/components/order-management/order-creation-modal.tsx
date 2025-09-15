/* eslint-disable style/indent */
'use client';

import type { OrderState, PaymentMethod } from '@/types/order';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
// Removed unused Select imports after migrating to SelectField
import { Textarea } from '@/components/shadcn-ui/textarea';
import { useOrderData } from '@/hooks/order/use-order-data';
// import { useOrderForm } from '@/hooks/order/use-order-form';
import { orderSubmission } from '@/hooks/order/use-order-submission';
import { ORDER_STATE_LABELS, PAYMENT_METHOD_LABELS } from '@/types/order';
import { useFormik } from 'formik';
import { Plus, Trash2, Zap } from 'lucide-react';

import { useCallback, useMemo, useState } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { SearchableCustomerSelect } from './searchable-customer-select';
import { SearchableProductSelect } from './searchable-product-select';

type OrderModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// --- Types for Formik values ---
type ProductItem = {
  id?: string;
  productId: string;
  variantId?: string;
  name: string;
  variantName?: string;
  price: number;
  quantity: number;
  total: number;
  note?: string;
};

type OrderFormValues = {
  customer: string;
  status: string;
  paymentMethod: string;
  orderNote: string;
  dueDate: Date | string;
  discount: number;
  discountType: 'amount' | 'percent';
  tags: string[];
  selectedProduct: string;
  productVariant: string;
  quantity: number;
  productNote: string;
  selectedItems: ProductItem[];
};

export default function OrderCreationModal({
  open,
  onOpenChange,
}: OrderModalProps) {
  const { customers, products, loading, getSuggestedProducts } = useOrderData();
  const [suggestedProductsVisible, setSuggestedProductsVisible]
    = useState(true);

  const toggleSuggestedProductsVisibility = () => {
    setSuggestedProductsVisible(!suggestedProductsVisible);
  };

  const initialValues: OrderFormValues = {
    customer: '',
    status: '',
    paymentMethod: '',
    orderNote: '',
    dueDate: '',
    discount: 0,
    discountType: 'amount',
    tags: [],
    selectedProduct: '',
    productVariant: '',
    quantity: 1,
    productNote: '',
    selectedItems: [],
  };

  const validationSchema = toFormikValidationSchema(
    z.object({
      customer: z.string().min(1, 'Vui lòng chọn khách hàng'),
      status: z.string().min(1, 'Vui lòng chọn trạng thái'),
      paymentMethod: z.string().min(1, 'Vui lòng chọn phương thức thanh toán'),
      orderNote: z.string().max(1000, 'Ghi chú quá dài').optional(),
      dueDate: z.union([z.date(), z.string()]).optional(),
      discount: z.number().min(0, 'Giảm giá không hợp lệ').optional(),
      discountType: z.enum(['amount', 'percent']).optional(),
      tags: z.array(z.string()).optional(),
      selectedProduct: z.string().optional(),
      productVariant: z.string().optional(),
      quantity: z.number().min(1).optional(),
      productNote: z.string().optional(),
      selectedItems: z
        .array(
          z.object({
            productId: z.string(),
            variantId: z.string().optional(),
            name: z.string(),
            variantName: z.string().optional(),
            price: z.number(),
            quantity: z.number(),
            total: z.number(),
            note: z.string().optional(),
          }),
        )
        .optional(),
    }),
  );

  const { submitOrder } = orderSubmission();

  const handleClose = useCallback(
    (formikInstance: typeof formik) => {
      formikInstance.resetForm();
      onOpenChange(false);
    },
    [onOpenChange],
  );

  const handleCancel = useCallback(
    (formikInstance: typeof formik) => {
      handleClose(formikInstance);
    },
    [handleClose],
  );

  const handleSaveDraft = useCallback(
    (formikInstance: typeof formik) => {
      console.warn('Saving draft...');
      handleClose(formikInstance);
    },
    [handleClose],
  );

  // Formik instance with FieldArray for selectedItems
  const formik = useFormik<OrderFormValues>({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const status = values.status as OrderState;
      const paymentMethod = values.paymentMethod as PaymentMethod;
      const dueDate = values.dueDate ? new Date(values.dueDate) : new Date();
      const totalAmount = values.selectedItems.reduce(
        (sum, item) => sum + item.total,
        0,
      );
      const result = await submitOrder({
        customer: values.customer,
        status,
        paymentMethod,
        orderNote: values.orderNote,
        selectedItems: values.selectedItems,
        totalAmount,
        dueDate,
        discount: values.discount,
      });
      if (result.success) {
        handleClose(formik);
        resetForm();
      } else {
        console.error('Failed to create order:', result.error);
      }
    },
  });

  // Lấy customer object từ id (nếu cần)
  const selectedCustomer = useMemo(() => {
    return customers.find(c => c.id === formik.values.customer) ?? null;
  }, [formik.values.customer, customers]);
  const suggestedProducts = useMemo(() => {
    if (!selectedCustomer) {
      return [];
    }
    return getSuggestedProducts();
  }, [selectedCustomer, getSuggestedProducts]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const availableTags = ['Ưu tiên', 'Giao gấp', 'Khách VIP', 'Hóa đơn đỏ'];

  const toggleTag = (tag: string) => {
    const currentTags = formik.values.tags;
    if (currentTags.includes(tag)) {
      formik.setFieldValue(
        'tags',
        currentTags.filter(t => t !== tag),
      );
    } else {
      formik.setFieldValue('tags', [...currentTags, tag]);
    }
  };

  const totals = useMemo(() => {
    const subtotal = formik.values.selectedItems.reduce(
      (sum, item) => sum + item.total,
      0,
    );

    let discountAmount = 0;
    if (formik.values.discountType === 'percent') {
      discountAmount = (subtotal * (formik.values.discount || 0)) / 100;
    } else {
      discountAmount = formik.values.discount || 0;
    }

    const totalAfterDiscount = subtotal - discountAmount;
    const tax = totalAfterDiscount * 0.1; // 10% VAT
    const total = totalAfterDiscount + tax;

    return {
      subtotal,
      discountAmount,
      tax,
      total,
    };
  }, [
    formik.values.selectedItems,
    formik.values.discount,
    formik.values.discountType,
  ]);

  const handleAddSuggestion = useCallback(
    (product: any, _type: 'upsell' | 'crosssell') => {
      // Assuming product has id, name, price.
      // For simplicity, we'll add it as a single item without variants for now.
      // The quantity will be set to 1, and note to empty.
      const newItem: ProductItem = {
        id: `${Date.now()}-${product.id}`, // Unique ID for the item in the list
        productId: product.id,
        variantId: '', // No variant selected for suggestions for now
        name: product.name,
        variantName: '', // No variant name
        price: Number(product.price), // Using product.price as basePrice is not available
        quantity: 1,
        total: Number(product.price),
        note: '',
      };

      formik.setFieldValue('selectedItems', [
        ...(formik.values.selectedItems || []),
        newItem,
      ]);

      // Resetting product selection fields after adding
      formik.setFieldValue('selectedProduct', '');
      formik.setFieldValue('productVariant', '');
      formik.setFieldValue('quantity', 1);
      formik.setFieldValue('productNote', '');

      // Optionally, you might want to remove the product from suggestions or mark it as added.
      // For now, we'll just add it to the order.
    },
    [formik],
  );

  if (loading) {
    return null;
  }

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent size="4xl" onInteractOutside={e => e.preventDefault()}>
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-lg font-medium">
            Tạo đơn hàng mới
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Customer Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <SearchableCustomerSelect
                  formik={formik}
                  name="customer"
                  defaultCustomers={customers}
                  label="Khách hàng"
                  required
                  buttonProps={{
                    className:
                      'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                  }}
                />
                {/* Customer Selection Detail */}
                <div>
                  {selectedCustomer && (
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm">
                        <div>
                          <strong>Email:</strong>
                          {' '}
                          {selectedCustomer.primaryEmail}
                        </div>
                        {selectedCustomer.companyName && (
                          <div className="mt-2">
                            <strong>Công ty:</strong>
                            {' '}
                            {selectedCustomer.companyName}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-600">
                    Cài đặt đơn hàng
                  </Label>
                  <div className="space-y-2">
                    <SelectField
                      formik={formik}
                      name="status"
                      options={Object.entries(ORDER_STATE_LABELS).map(
                        ([value, label]) => ({
                          value,
                          label,
                        }),
                      )}
                      label="Trạng thái"
                      required
                      buttonProps={{
                        className:
                          'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <SelectField
                    formik={formik}
                    name="paymentMethod"
                    options={Object.entries(PAYMENT_METHOD_LABELS).map(
                      ([value, label]) => ({
                        value,
                        label,
                      }),
                    )}
                    label="Phương thức thanh toán"
                    required
                    buttonProps={{
                      className:
                        'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Thêm sản phẩm
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">
                    Sản phẩm
                  </Label>
                  <SearchableProductSelect
                    formik={formik}
                    name="selectedProduct"
                    defaultProducts={products}
                    placeholder="Chọn sản phẩm"
                    buttonProps={{
                      className:
                        'w-full border border-gray-300 rounded px-3 py-2 text-sm h-10',
                    }}
                  />
                </div>

                {formik.values.selectedProduct
                  && (() => {
                    const selectedProduct = products.find(
                      p => p.id === formik.values.selectedProduct,
                    );
                    return selectedProduct?.variants
                      && selectedProduct.variants.length > 0
                      ? (
                        <div>
                          <Label className="block text-sm font-medium text-gray-700 mb-1">
                            Chọn gói
                          </Label>
                          <SelectField
                            name="productVariant"
                            formik={formik}
                            options={(() => {
                              const prod = products.find(
                                p => p.id === formik.values.selectedProduct,
                              );
                              return prod?.variants
                                ? (prod.variants as any[]).map(v => ({
                                  value: v.id,
                                  label: `${v.name} (${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(v.price))})`,
                                }))
                                : [];
                            })()}
                            placeholder="Mặc định"
                            disabled={!formik.values.selectedProduct}
                            buttonProps={{
                              className:
                                'w-full border border-gray-300 rounded px-3 py-2 text-sm h-10',
                            }}
                          />
                        </div>
                      )
                      : null;
                  })()}

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">
                    Số lượng
                  </Label>
                  <InputField
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    label=""
                    formik={formik}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-10"
                  />
                </div>

                <div className="flex items-end">
                  <Button
                    onClick={() => {
                      const prod = products.find(
                        p => p.id === formik.values.selectedProduct,
                      );
                      if (!prod) {
                        return;
                      }
                      const variant = (
                        prod.variants as any[] | undefined
                      )?.find(v => v.id === formik.values.productVariant);
                      const price = variant
                        ? Number(variant.price)
                        : Number(prod.price);
                      const newItem = {
                        id: `${Date.now()}`,
                        productId: prod.id,
                        variantId: variant?.id || '',
                        name: prod.name as string,
                        variantName: (variant?.name as string) || '',
                        price,
                        quantity: formik.values.quantity,
                        total: price * formik.values.quantity,
                        note: formik.values.productNote,
                      };
                      formik.setFieldValue('selectedItems', [
                        ...(formik.values.selectedItems || []),
                        newItem,
                      ]);
                      // Reset fields
                      formik.setFieldValue('selectedProduct', '');
                      formik.setFieldValue('productVariant', '');
                      formik.setFieldValue('quantity', 1);
                      formik.setFieldValue('productNote', '');
                    }}
                    disabled={!formik.values.selectedProduct}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm h-10"
                  >
                    <Plus className="w-4 h-4 inline mr-1" />
                    Thêm
                  </Button>
                </div>
              </div>

              {formik.values.selectedProduct && (
                <div className="mb-4">
                  <Label className="block text-sm font-medium text-gray-700 mb-1">
                    Ghi chú cho sản phẩm
                  </Label>
                  <InputField
                    type="text"
                    name="productNote"
                    formik={formik}
                    placeholder="Ví dụ: Khách yêu cầu tư vấn online"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
              )}
            </div>

            {/* Selected Products List */}
            {formik.values.selectedItems
              && formik.values.selectedItems.length > 0 && (
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Sản phẩm đã chọn
                  </h3>

                  <div className="space-y-3">
                    {formik.values.selectedItems.map(item => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">
                            {item.name}
                            {item.variantName && (
                              <span className="text-sm text-gray-600">
                                &nbsp;-
                                {item.variantName}
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-600">
                            {new Intl.NumberFormat('vi-VN', {
                              style: 'currency',
                              currency: 'VND',
                            }).format(Number(item.price))}
                            &nbsp;x
                            {item.quantity}
                            &nbsp;=
                            {new Intl.NumberFormat('vi-VN', {
                              style: 'currency',
                              currency: 'VND',
                            }).format(Number(item.total))}
                          </div>
                          {item.note && (
                            <div className="text-sm text-blue-600">
                              📝
                              {item.note}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = formik.values.selectedItems.filter(
                              item2 => item2.id !== item.id,
                            );
                            formik.setFieldValue('selectedItems', updated);
                          }}
                          className="p-1 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Suggested Products */}
            {suggestedProducts.length > 0 && suggestedProductsVisible && (
              <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-blue-900">
                    <Zap className="w-5 h-5 inline mr-2" />
                    Đề xuất sản phẩm
                  </h3>
                </div>

                {/* Placeholder for Upsell */}
                <div className="mb-4">
                  <h4 className="font-medium text-blue-800 mb-2">
                    Nâng cấp (Upsell)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {suggestedProducts.map(
                      (
                        product, // Assuming all are upsell for now
                      ) => (
                        <div
                          key={product.id as string}
                          className="flex items-center justify-between p-3 bg-white rounded border"
                        >
                          <div>
                            <div className="font-medium text-gray-900">
                              {product.name as string}
                            </div>
                            <div className="text-sm text-gray-600">
                              {new Intl.NumberFormat('vi-VN', {
                                style: 'currency',
                                currency: 'VND',
                              }).format(Number(product.price))}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleAddSuggestion(product, 'upsell')}
                            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                          >
                            Thêm
                          </button>
                        </div>
                      ),
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleSuggestedProductsVisibility}
                  className="text-blue-800 text-sm block text-center cursor-pointer w-full"
                >
                  Ẩn đề xuất
                </button>
              </div>
            )}
            {suggestedProducts.length > 0 && !suggestedProductsVisible && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={toggleSuggestedProductsVisibility}
                  className="text-blue-800 text-sm block text-right cursor-pointer"
                >
                  Hiện đề xuất
                </button>
              </div>
            )}

            {/* Discount and Totals */}
            {formik.values.selectedItems.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {/* Discount */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-3">
                      Giảm giá
                    </h3>
                    <div className="flex items-center space-x-3">
                      <InputField
                        type="number"
                        min="0"
                        name="discount"
                        formik={formik}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm h-10"
                        placeholder="0"
                      />
                      <SelectField
                        name="discountType"
                        formik={formik}
                        options={[
                          { value: 'amount', label: 'VNĐ' },
                          { value: 'percent', label: '%' },
                        ]}
                        buttonProps={{
                          className:
                            'border border-gray-300 rounded px-3 py-2 text-sm h-10',
                        }}
                      />
                    </div>
                    {formik.values.discount > 0 && (
                      <div className="mt-2 text-sm text-green-600">
                        Giảm:
                        {' '}
                        {formatCurrency(totals.discountAmount)}
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Ghi chú đơn hàng
                    </Label>
                    <Textarea
                      value={formik.values.orderNote}
                      onChange={e =>
                        formik.setFieldValue('orderNote', e.target.value)}
                      rows={3}
                      placeholder="Ví dụ: Gửi hợp đồng qua Zalo, Khách cần hóa đơn gấp"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                      maxLength={500}
                    />
                    <div className="mt-1 text-xs text-gray-500">
                      {formik.values.orderNote.length}
                      /500 ký tự
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Nhãn
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {availableTags.map(tag => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded text-sm border ${formik.values.tags.includes(tag)
                            ? 'bg-blue-100 border-blue-300 text-blue-800'
                            : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Deadline */}
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Thời hạn thanh toán
                    </Label>
                    <InputField
                      type="datetime-local"
                      name="dueDate"
                      formik={formik}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-10"
                    />
                  </div>
                </div>

                {/* Order Summary */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Tổng kết đơn hàng
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Tạm tính:</span>
                      <span>{formatCurrency(totals.subtotal)}</span>
                    </div>

                    {totals.discountAmount > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Giảm giá:</span>
                        <span>
                          -
                          {formatCurrency(totals.discountAmount)}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-sm">
                      <span>Thuế VAT (10%):</span>
                      <span>{formatCurrency(totals.tax)}</span>
                    </div>

                    <div className="border-t border-gray-200 pt-3">
                      <div className="flex justify-between text-lg font-semibold">
                        <span>Tổng cộng:</span>
                        <span className="text-blue-600">
                          {formatCurrency(totals.total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-xs text-gray-500">
                    <div>Mã đơn sẽ được tự động tạo khi lưu</div>
                    <div>Người tạo: Nguyễn Sales Manager</div>
                    <div>
                      Thời gian:
                      {new Date().toLocaleString('vi-VN')}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogBody>
        <DialogFooter>
          {/* Action Buttons */}
          <form onSubmit={formik.handleSubmit} className="w-full">
            <div className="flex justify-between items-center w-full">
              <p className="text-sm flex-1 text-left block">
                Tạo đơn nhanh từ tin nhắn Zalo/Facebook
              </p>
              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleCancel(formik)}
                >
                  Hủy
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSaveDraft(formik)}
                >
                  Lưu nháp
                </Button>
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={
                    !formik.values.customer
                    || !formik.values.selectedItems
                    || formik.values.selectedItems.length === 0
                    || formik.isSubmitting
                  }
                >
                  {formik.isSubmitting ? 'Đang xử lý...' : 'Tạo đơn hàng'}
                </Button>
              </div>
            </div>
          </form>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
}
