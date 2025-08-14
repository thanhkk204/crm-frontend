'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import CustomerDetailModalRefactored from './detail/customer-detail-modal';

type CustomerDetailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: CustomerDisplayData;
  onEdit?: (customer: CustomerDisplayData) => void;
  onDelete?: (customer: CustomerDisplayData) => void;
  onViewOrders?: (customer: CustomerDisplayData) => void;
};

const CustomerDetailModal = (props: CustomerDetailModalProps) => {
  return <CustomerDetailModalRefactored {...props} />;
};

export default CustomerDetailModal;
