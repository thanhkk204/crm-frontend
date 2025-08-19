'use client';

import type { OrderState, PaymentMethod } from '@/types/order';
import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import { DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
// Removed unused Select imports after migrating to SelectField
import { Textarea } from '@/components/shadcn-ui/textarea';
import { useOrderData } from '@/hooks/order/use-order-data';
// import { useOrderForm } from '@/hooks/order/use-order-form';
import { orderSubmission } from '@/hooks/order/use-order-submission';
import { ORDER_STATE_LABELS, PAYMENT_METHOD_LABELS } from '@/types/order';
import { useFormik } from 'formik';
import { Plus, Zap } from 'lucide-react';

import { useCallback, useMemo } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import OrderSummary from './order-summary';
import SelectedProductsList from './selected-products-list';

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
  dueDate: Date;
  discount: number;
  selectedProduct: string;
  productVariant: string;
  quantity: number;
  productNote: string;
  selectedItems: ProductItem[];
};

export default function OrderCreationModal({ open, onOpenChange }: OrderModalProps) {
  const { customers, products, loading, getSuggestedProducts } = useOrderData();
  const initialValues: OrderFormValues = {
    customer: '',
    status: '',
    paymentMethod: '',
    orderNote: '',
    dueDate: new Date(),
    discount: 0,
    selectedProduct: '',
    productVariant: '',
    quantity: 1,
    productNote: '',
    selectedItems: [],
  };

  const validationSchema = toFormikValidationSchema(z.object({
    customer: z.string().min(1, 'Vui lòng chọn khách hàng'),
    status: z.string().min(1, 'Vui lòng chọn trạng thái'),
    paymentMethod: z.string().min(1, 'Vui lòng chọn phương thức thanh toán'),
    orderNote: z.string().max(1000, 'Ghi chú quá dài').optional(),
    dueDate: z.date(),
    discount: z.number().min(0, 'Giảm giá không hợp lệ').optional(),
    selectedProduct: z.string().optional(),
    productVariant: z.string().optional(),
    quantity: z.number().min(1).optional(),
    productNote: z.string().optional(),
    selectedItems: z.array(z.object({
      productId: z.string(),
      variantId: z.string().optional(),
      name: z.string(),
      variantName: z.string().optional(),
      price: z.number(),
      quantity: z.number(),
      total: z.number(),
      note: z.string().optional(),
    })).optional(),
  }));

  const { submitOrder } = orderSubmission();

  const handleClose = useCallback((formikInstance: typeof formik) => {
    formikInstance.resetForm();
    onOpenChange(false);
  }, [onOpenChange]);

  const handleCancel = useCallback((formikInstance: typeof formik) => {
    handleClose(formikInstance);
  }, [handleClose]);

  const handleSaveDraft = useCallback((formikInstance: typeof formik) => {
    console.warn('Saving draft...');
    handleClose(formikInstance);
  }, [handleClose]);

  // Formik instance with FieldArray for selectedItems
  const formik = useFormik<OrderFormValues>({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const status = values.status as OrderState;
      const paymentMethod = values.paymentMethod as PaymentMethod;
      const dueDate = values.dueDate ? new Date(values.dueDate) : new Date();
      const totalAmount = values.selectedItems.reduce((sum, item) => sum + item.total, 0);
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

  const handleAddSuggestion = useCallback((product: any, _type: 'upsell' | 'crosssell') => {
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

    formik.setFieldValue('selectedItems', [...(formik.values.selectedItems || []), newItem]);

    // Resetting product selection fields after adding
    formik.setFieldValue('selectedProduct', '');
    formik.setFieldValue('productVariant', '');
    formik.setFieldValue('quantity', 1);
    formik.setFieldValue('productNote', '');

    // Optionally, you might want to remove the product from suggestions or mark it as added.
    // For now, we'll just add it to the order.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.selectedItems, formik.setFieldValue]);

  if (loading) {
    return null;
  }

  const customerOptions = customers.map((c) => {
    return ({
      value: c.id as string,
      label: c.fullName,
    });
  });

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent size="4xl" onInteractOutside={e => e.preventDefault()}>
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-lg font-medium">Tạo đơn hàng mới</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Customer Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <SelectField
                  formik={formik}
                  name="customer"
                  options={customerOptions}
                  label="Khách hàng"
                  required
                  buttonProps={{
                    className: 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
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
                          {selectedCustomer.email}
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
                  <Label className="text-sm font-medium text-gray-600">Cài đặt đơn hàng</Label>
                  <div className="space-y-2">
                    <SelectField
                      formik={formik}
                      name="status"
                      options={Object.entries(ORDER_STATE_LABELS).map(([value, label]) => ({
                        value,
                        label,
                      }))}
                      label="Trạng thái"
                      required
                      buttonProps={{
                        className: 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <SelectField
                    formik={formik}
                    name="paymentMethod"
                    options={Object.entries(PAYMENT_METHOD_LABELS).map(([value, label]) => ({
                      value,
                      label,
                    }))}
                    label="Phương thức thanh toán"
                    required
                    buttonProps={{
                      className: 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Suggested Products */}
            {suggestedProducts.length > 0 && (
              <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                <h3 className="text-lg font-medium text-blue-900 mb-4">
                  <Zap className="w-5 h-5 inline mr-2" />
                  Đề xuất sản phẩm
                </h3>

                {/* Placeholder for Upsell */}
                <div className="mb-4">
                  <h4 className="font-medium text-blue-800 mb-2">Nâng cấp (Upsell)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {suggestedProducts.map(product => ( // Assuming all are upsell for now
                      <div key={product.id as string} className="flex items-center justify-between p-3 bg-white rounded border">
                        <div>
                          <div className="font-medium text-gray-900">{product.name as string}</div>
                          <div className="text-sm text-gray-600">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(product.price))}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddSuggestion(product, 'upsell')}
                          className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                        >
                          Thêm
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Placeholder for Cross-sell - if data structure changes, this can be populated */}
                {/* {suggestedProducts.length > 0 && ( // Example if cross-sell data was available */}
                {/*   <div> */}
                {/*     <h4 className="font-medium text-blue-800 mb-2">Sản phẩm bổ sung (Cross-sell)</h4> */}
                {/*     <div className="grid grid-cols-1 md:grid-cols-2 gap-3"> */}
                {/*       {suggestedProducts.map(product => ( // Replace with actual cross-sell products */}
                {/*         <div key={product.id as string} className="flex items-center justify-between p-3 bg-white rounded border"> */}
                {/*           <div> */}
                {/*             <div className="font-medium text-gray-900">{product.name as string}</div> */}
                {/*             <div className="text-sm text-gray-600"> */}
                {/*               {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(product.price))} */}
                {/*             </div> */}
                {/*           </div> */}
                {/*           <button */}
                {/*             onClick={() => handleAddSuggestion(product, 'crosssell')} */}
                {/*             className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700" */}
                {/*           > */}
                {/*             Thêm */}
                {/*           </button> */}
                {/*         </div> */}
                {/*       ))} */}
                {/*     </div> */}
                {/*   </div> */}
                {/* )} */}
              </div>
            )}

            {/* Add Products Section */}
            <div className="space-y-4">
              <Label className="text-base font-medium">Thêm sản phẩm</Label>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="product" className="text-sm">Sản phẩm</Label>
                  <SelectField
                    name="selectedProduct"
                    formik={formik}
                    options={products.map(p => ({ value: p.id as string, label: p.name as string }))}
                    placeholder="Chọn sản phẩm"
                  // Không dùng onChange, rely on Formik default
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="variant" className="text-sm">Biến thể</Label>
                  <SelectField
                    name="productVariant"
                    formik={formik}
                    options={(() => {
                      const prod = products.find(p => p.id === formik.values.selectedProduct);
                      return prod?.variants ? (prod.variants as any[]).map(v => ({ value: v.id, label: v.name })) : [];
                    })()}
                    placeholder="Chọn biến thể"
                    disabled={!formik.values.selectedProduct}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity" className="text-sm">Số lượng</Label>
                  <InputField
                    id="quantity"
                    name="quantity"
                    type="number"
                    value={formik.values.quantity}
                    onChange={e => formik.setFieldValue('quantity', Number(e.target.value))}
                    min="1"
                    label=""
                    formik={formik}
                  />
                </div>
                <div className="space-y-2 col-span-1 md:col-span-3">
                  <Label htmlFor="product-note" className="text-sm">Ghi chú cho sản phẩm</Label>
                  <Textarea
                    id="product-note"
                    value={formik.values.productNote}
                    onChange={e => formik.setFieldValue('productNote', e.target.value)}
                    placeholder="Ví dụ: Khách yêu cầu tư vấn online"
                  />
                </div>
                <Button
                  variant="secondary"
                  onClick={() => {
                    const prod = products.find(p => p.id === formik.values.selectedProduct);
                    if (!prod) {
                      return;
                    }
                    const variant = (prod.variants as any[] | undefined)?.find(v => v.id === formik.values.productVariant);
                    const price = variant ? Number(variant.price) : Number(prod.price);
                    const newItem = {
                      id: `${Date.now()}`,
                      productId: prod.id,
                      variantId: variant?.id || '',
                      name: prod.name as string,
                      variantName: variant?.name as string || '',
                      price,
                      quantity: formik.values.quantity,
                      total: price * formik.values.quantity,
                      note: formik.values.productNote,
                    };
                    formik.setFieldValue('selectedItems', [...(formik.values.selectedItems || []), newItem]);
                    // Reset fields
                    formik.setFieldValue('selectedProduct', '');
                    formik.setFieldValue('productVariant', '');
                    formik.setFieldValue('quantity', 1);
                    formik.setFieldValue('productNote', '');
                  }}
                  className="bg-gray-200 hover:bg-gray-300 col-span-1 md:col-span-3"
                  disabled={!formik.values.selectedProduct}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Thêm
                </Button>
              </div>

              {/* Selected Products List */}
              {formik.values.selectedItems && formik.values.selectedItems.length > 0 && (
                <SelectedProductsList
                  items={formik.values.selectedItems}
                  onUpdateQuantity={(itemId, newQuantity) => {
                    const updated = formik.values.selectedItems.map(item =>
                      item.id === itemId ? { ...item, quantity: newQuantity, total: newQuantity * item.price } : item,
                    );
                    formik.setFieldValue('selectedItems', updated);
                  }}
                  onRemoveItem={(itemId) => {
                    const updated = formik.values.selectedItems.filter(item => item.id !== itemId);
                    formik.setFieldValue('selectedItems', updated);
                  }}
                  totalAmount={formik.values.selectedItems.reduce((sum, item) => sum + item.total, 0)}
                />
              )}
            </div>

            {/* Additional Fields */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="due-date">Thời hạn thanh toán</Label>
                <DatePickerField
                  selected={formik.values.dueDate ? new Date(formik.values.dueDate) : new Date()}
                  onSelect={date => formik.setFieldValue('dueDate', date ?? '')}
                  mode="single"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="discount">Giảm giá</Label>
                <InputField
                  id="discount"
                  name="discount"
                  type="number"
                  label=""
                  formik={formik}
                  min="0"
                />
              </div>
            </div>

            {/* Order Note */}
            <div className="space-y-2">
              <Label htmlFor="order-note" className="text-sm">
                Ghi chú đơn hàng
              </Label>
              <Textarea
                id="order-note"
                value={formik.values.orderNote}
                onChange={e => formik.setFieldValue('orderNote', e.target.value)}
                placeholder="Nhập ghi chú cho đơn hàng"
              />
            </div>

            {/* Order Summary */}
            <OrderSummary
              subtotal={formik.values.selectedItems ? formik.values.selectedItems.reduce((sum, item) => sum + item.total, 0) : 0}
              discount={formik.values.discount}
            />

            {/* Quick Order Info */}
            <div className="text-sm text-gray-600 pt-4">Tạo đơn nhanh từ tin nhắn Zalo/Facebook</div>
          </div>
        </DialogBody>
        <DialogFooter>
          {/* Action Buttons */}
          <form onSubmit={formik.handleSubmit}>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" type="button" onClick={() => handleCancel(formik)}>
                Hủy
              </Button>
              <Button variant="outline" type="button" onClick={() => handleSaveDraft(formik)}>
                Lưu nháp
              </Button>
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700"
                disabled={!formik.values.customer || !formik.values.selectedItems || formik.values.selectedItems.length === 0}
              >
                Tạo đơn hàng
              </Button>
            </div>
          </form>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
}
