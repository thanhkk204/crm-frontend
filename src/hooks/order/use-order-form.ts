'use client';
import type { SelectedItem } from '@/hooks/order/use-order-submission';
import type { ObjectRecord } from '@/types/graphql';
import { OrderState, PaymentMethod } from '@/types/order';
import { useCallback, useState } from 'react';

export type OrderFormData = {
  customer: string;
  selectedCustomer: ObjectRecord | null;
  status: OrderState;
  paymentMethod: PaymentMethod;
  orderNote: string;
  selectedItems: SelectedItem[];
  productNote: string;
  dueDate: Date;
  tags: string[];
  discount: number;
};

const initialFormData: OrderFormData = {
  customer: '',
  selectedCustomer: null,
  status: OrderState.DRAFT,
  paymentMethod: PaymentMethod.BANK_TRANSFER,
  orderNote: '',
  selectedItems: [],
  productNote: '',
  dueDate: new Date(),
  tags: [],
  discount: 0,
};

export const useOrderForm = () => {
  const [formData, setFormData] = useState<OrderFormData>(initialFormData);

  const updateFormField = useCallback(
    <K extends keyof OrderFormData>(field: K, value: OrderFormData[K]) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    },
    [],
  );

  const updateCustomer = useCallback(
    (customerId: string, customerData: ObjectRecord | null) => {
      setFormData(prev => ({
        ...prev,
        customer: customerId,
        selectedCustomer: customerData,
      }));
    },
    [],
  );

  const updateCustomerVip = useCallback((isVip: boolean) => {
    setFormData((prev) => {
      if (!prev.selectedCustomer) {
        return prev;
      }
      return {
        ...prev,
        selectedCustomer: {
          ...prev.selectedCustomer,
          isVip,
        },
      };
    });
  }, []);

  const addSelectedItem = useCallback((item: SelectedItem) => {
    setFormData(prev => ({
      ...prev,
      selectedItems: [...prev.selectedItems, item],
    }));
  }, []);

  const updateSelectedItem = useCallback(
    (itemId: string, updates: Partial<SelectedItem>) => {
      setFormData(prev => ({
        ...prev,
        selectedItems: prev.selectedItems.map(item =>
          item.id === itemId ? { ...item, ...updates } : item,
        ),
      }));
    },
    [],
  );

  const removeSelectedItem = useCallback((itemId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedItems: prev.selectedItems.filter(item => item.id !== itemId),
    }));
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  return {
    formData,
    updateFormField,
    updateCustomer,
    updateCustomerVip,
    addSelectedItem,
    updateSelectedItem,
    removeSelectedItem,
    resetForm,
  };
};
