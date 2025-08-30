/* eslint-disable react/no-array-index-key */
'use client';
import NotableOrderCard from '@/components/order-management/notable-order-card';
import RecentActivityCard from '@/components/order-management/recent-activity-card';
import InfoCard from '@/components/sales-activities/info-card';
import StatCard from '@/components/sales-activities/stat-card';
import {
  OrderStateEnum,
  useFetchOrderOverviewQuery,
  useFindHistoryQuery,
  useFindManyOrderQuery,
} from '@/generated/graphql';
import { isBeforeDate } from '@/utils/date/date';
import { joinFullName, numberMoneyVND } from '@/utils/functions';
import { formatDistance } from 'date-fns';
import { useMemo } from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { IoWarningOutline } from 'react-icons/io5';
import { MdAttachMoney } from 'react-icons/md';
import { RiVipLine } from 'react-icons/ri';
import EmtyCard from '../core-ui/emty-card';
import { ScrollArea } from '../shadcn-ui/scroll-area';

const OverviewTab = () => {
  const { data: dataFetchOverview } = useFetchOrderOverviewQuery();
  const { data: dataHistory, loading: loadingHistory } = useFindHistoryQuery();
  const { data: dataOrder, loading: loadingOrder } = useFindManyOrderQuery({
    variables: {
      limit: 5,
      filter: {
        state: {
          in: [OrderStateEnum.PENDING],
        },
      },
    },
  });

  const stats = useMemo(() => {
    const currentData = dataFetchOverview?.fetchOrderOverview;
    return [
      {
        title: 'Tổng đơn hàng',
        value: numberMoneyVND(currentData?.totalOrders ?? 0),
        icon: <FiShoppingCart size={20} />,
        baseColor: 'blue' as const,
      },
      {
        title: 'Tổng doanh thu',
        value: `${numberMoneyVND(currentData?.totalRevenue ?? 0)} đ`,
        icon: <MdAttachMoney size={20} />,
        baseColor: 'green' as const,
      },
      {
        title: 'Chưa thanh toán',
        value: numberMoneyVND(currentData?.unpaidOrders ?? 0),
        icon: <IoWarningOutline size={20} />, // Placeholder icon
        baseColor: 'red' as const,
      },
      {
        title: 'Khách VIP',
        value: numberMoneyVND(currentData?.vipCustomers ?? 0),
        icon: <RiVipLine size={20} />, // Placeholder icon
        baseColor: 'purple' as const,
      },
    ];
  }, [dataFetchOverview]);

  const orderHistories = dataHistory?.orderHistories?.edges ?? [];
  const orders = dataOrder?.orders?.edges ?? [];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => {
          const id = `${index}`;
          return <StatCard key={id} {...stat} />;
        })}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard
          title="Đơn hàng cần chú ý"
          titleClassName="text-gray-800"
          bgColor="bg-white"
          borderColor="border-gray-100"
        >
          <ScrollArea className="max-h-60">
            <div className="space-y-2">
              {orders.map((order, index) => {
                const currentOrder = order?.node;
                const isDue = currentOrder?.dueDate
                  ? isBeforeDate(currentOrder?.dueDate, new Date())
                  : false;
                return (
                  <NotableOrderCard
                    key={index}
                    id={currentOrder?.orderNumber ?? ''}
                    customer={joinFullName((currentOrder?.person as any) ?? {})}
                    status={(currentOrder?.state ?? '') as any}
                    isDue={isDue}
                  />
                );
              })}

              {orders?.length <= 0 && !loadingOrder && <EmtyCard />}
            </div>
          </ScrollArea>
        </InfoCard>
        <InfoCard
          title="Hoạt động gần đây"
          titleClassName="text-gray-800"
          bgColor="bg-white"
          borderColor="border-gray-100"
        >
          <ScrollArea className="max-h-60">
            <div className="space-y-2">
              {orderHistories?.map((item, index) => {
                const current = item?.node;
                return (
                  <RecentActivityCard
                    key={index}
                    orderId={current?.order?.orderNumber ?? ''}
                    baseColor="blue"
                    type={current?.note ?? ''}
                    time={
                      current?.createdAt
                        ? formatDistance(current?.createdAt, new Date(), {
                            addSuffix: true,
                          })
                        : ''
                    }
                  />
                );
              })}
              {orderHistories?.length <= 0 && !loadingHistory && <EmtyCard />}
            </div>
          </ScrollArea>
        </InfoCard>
      </div>
    </>
  );
};

export default OverviewTab;
