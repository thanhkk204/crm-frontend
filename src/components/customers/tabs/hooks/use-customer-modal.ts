import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';

export const useCustomerModal = () => {
  const [selectedCustomer, setSelectedCustomer] = useState<
    CustomerDisplayData | undefined
  >();
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const handleViewCustomer = useCallback((customer: CustomerDisplayData) => {
    setSelectedCustomer(customer);
    setIsDetailModalOpen(true);
  }, []);

  const handleCallCustomer = useCallback((phone: string) => {
    if (phone) {
      window.open(`tel:${phone}`);
    } else {
      toast.info('Khách hàng này chưa có số điện thoại.');
    }
  }, []);

  const handleMailCustomer = useCallback((email: string) => {
    if (email) {
      window.open(`mailto:${email}`);
    } else {
      toast.info('Khách hàng này chưa có email.');
    }
  }, []);

  const closeModal = useCallback(() => {
    setIsDetailModalOpen(false);
    setSelectedCustomer(undefined);
  }, []);

  return {
    selectedCustomer,
    isDetailModalOpen,
    setIsDetailModalOpen,
    handleViewCustomer,
    handleCallCustomer,
    handleMailCustomer,
    closeModal,
  };
};
