import {
  OrderPaymentMethodEnum,
  OrderStateEnum,
  useFindManyOrderQuery,
} from '@/generated/graphql';
import { OrderState, PaymentMethod } from '@/types/order';
import { useMemo } from 'react';

/**
 * Maps OrderStateEnum from GraphQL to local OrderState enum
 * Falls back to DRAFT for unmapped states (CANCELLED, COMPLETED)
 */
const mapOrderStateEnumToOrderState = (
  state: OrderStateEnum | null | undefined,
): OrderState => {
  switch (state) {
    case OrderStateEnum.DRAFT:
      return OrderState.DRAFT;
    case OrderStateEnum.PENDING:
      return OrderState.PENDING;
    case OrderStateEnum.CONFIRMED:
      return OrderState.CONFIRMED;
    case OrderStateEnum.CANCELLED:
    case OrderStateEnum.COMPLETED:
    default:
      return OrderState.DRAFT;
  }
};

/**
 * Maps OrderPaymentMethodEnum from GraphQL to local PaymentMethod enum
 * Falls back to CUSTOM for unmapped methods (CREDIT_CARD)
 */
const mapOrderPaymentMethodEnumToPaymentMethod = (
  method: OrderPaymentMethodEnum | null | undefined,
): PaymentMethod => {
  switch (method) {
    case OrderPaymentMethodEnum.CASH:
      return PaymentMethod.CASH;
    case OrderPaymentMethodEnum.BANK_TRANSFER:
      return PaymentMethod.BANK_TRANSFER;
    case OrderPaymentMethodEnum.INSTALLMENT:
      return PaymentMethod.INSTALLMENT;
    case OrderPaymentMethodEnum.MOMO:
      return PaymentMethod.MOMO;
    case OrderPaymentMethodEnum.CUSTOM:
      return PaymentMethod.CUSTOM;
    case OrderPaymentMethodEnum.CREDIT_CARD:
    default:
      return PaymentMethod.CUSTOM;
  }
};

/**
 * Hook to fetch order details by order number
 */
export const useOrderDetailByNumber = (orderNumber: string | null) => {
  const { data, loading, error, refetch } = useFindManyOrderQuery({
    variables: {
      filter: orderNumber
        ? {
            orderNumber: {
              eq: orderNumber,
            },
          }
        : undefined,
      limit: 1,
    },
    skip: !orderNumber,
    errorPolicy: 'all',
    fetchPolicy: 'cache-and-network',
  });

  // Transform the GraphQL response to a more usable format
  const orderDetail = useMemo(() => {
    if (!data?.orders?.edges?.[0]?.node) {
      return null;
    }

    const node = data.orders.edges[0].node;

    // Get product information
    const productItems
      = node.productOrders?.edges
        ?.map(edge => edge.node?.name)
        .filter(Boolean)
        .join(', ') || 'Không có sản phẩm';

    // Get customer information
    const customerName
      = `${node.person?.name?.firstName ?? ''} ${node.person?.name?.lastName ?? ''}`.trim()
        || 'Không có tên';
    const customerPhone
      = node.person?.phones?.primaryPhoneNumber || 'Không có số điện thoại';
    const customerEmail = node.person?.emails?.primaryEmail || 'Không có email';

    return {
      id: node.id,
      orderNumber: node.orderNumber ?? '',
      customerName,
      customerPhone,
      customerEmail,
      product: productItems,
      totalAmount: new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
      }).format(node.totalAmount ?? 0),
      status: mapOrderStateEnumToOrderState(node.state),
      paymentStatus: mapOrderPaymentMethodEnumToPaymentMethod(
        node.paymentMethod,
      ),
      orderDate: node.orderDate
        ? new Date(node.orderDate).toLocaleDateString('vi-VN')
        : '',
      dueDate: node.dueDate
        ? new Date(node.dueDate).toLocaleDateString('vi-VN')
        : '',
      note: node.note ?? '',
      // Additional detailed information for potential future use
      rawData: node, // Keep the raw data for more detailed access
      histories:
        node.histories?.edges?.map(edge => edge.node).filter(Boolean) || [],
      productOrders:
        node.productOrders?.edges?.map(edge => edge.node).filter(Boolean)
        || [],
      person: node.person,
      createdAt: node.createdAt,
      updatedAt: node.updatedAt,
      deletedAt: node.deletedAt,
      personId: node.personId,
    };
  }, [data]);

  return {
    orderDetail,
    loading,
    error,
    refetch,
    // Helper to check if we have data
    hasData: !!orderDetail,
    // Helper to check if order was found
    orderFound: !!data?.orders?.edges?.[0]?.node,
  };
};
