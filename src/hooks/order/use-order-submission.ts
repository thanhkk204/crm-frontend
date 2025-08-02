'use client';

import type { OrderState, PaymentMethod } from '@/types/order';
import { use_CreateOneOrderMutation } from '@/generated/graphql';

export type SelectedItem = {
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

export type OrderSubmissionData = {
  customer: string;
  status: OrderState;
  paymentMethod: PaymentMethod;
  orderNote: string;
  selectedItems: SelectedItem[];
  totalAmount: number;
  dueDate: Date;
  discount: number;
};

export const orderSubmission = () => {
  const [createOrder] = use_CreateOneOrderMutation({
    refetchQueries: ['findManyOrder'],
  });

  const submitOrder = async (data: OrderSubmissionData) => {
    try {
      await createOrder({
        variables: {
          data: {
            note: data.orderNote,
            customerId: data.customer,
            dueDate: data.dueDate.toISOString(),
            discount: data.discount,
            state: data.status, // Đổi từ status sang state
            paymentMethod: data.paymentMethod,
            productItems: data.selectedItems.map((item) => {
              const productItem: any = {
                note: item.note,
                productId: item.productId,
                quantity: item.quantity || 1,
              };
              if (item.variantId) {
                productItem.variantId = item.variantId;
              }
              return productItem;
            }),
          } as any,
        },
      });
      return { success: true as const };
    } catch (error) {
      return {
        success: false as const,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  };

  return { submitOrder };
};
