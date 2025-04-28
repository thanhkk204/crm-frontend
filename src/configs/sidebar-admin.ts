import type { ISidebar } from '@/types/sidebar';
import { routerPath } from './router-path';

const configSidebar: ISidebar[] = [
  {
    title: 'Dashboard',
    icon: 'UsersRound',
  },

  {
    title: 'Khách hàng',
    icon: 'CalendarCheck',
    children: [
      {
        title: 'Danh sách khách hàng',
        path: routerPath.scheduleEmail,
      },

      {
        title: 'Khách hàng chưa mua',
        path: routerPath.historySendEmail,
      },

      {
        title: 'Khách hàng đã mua',
        path: routerPath.historySendEmail,
      },

      {
        title: 'Chăm sóc khách hàng',
        path: routerPath.historySendEmail,
      },
    ],
  },

  {
    title: 'Hoạt động bán hàng',
    icon: 'LayoutTemplate',
    children: [
      {
        title: 'Call center',
        path: routerPath.templateEmail,
      },

      {
        title: 'Chiến dịch bán hàng',
        path: routerPath.templateEmail,
      },

      {
        title: 'Quản lý chat đa kênh - Inbox',
        path: routerPath.templateEmail,
      },

      {
        title: 'Zalo Marketing',
        path: routerPath.templateEmail,
      },

      {
        title: 'Email Marketing',
        path: routerPath.templateEmail,
      },

      {
        title: 'Landing',
        path: routerPath.templateEmail,
      },
    ],
  },

  {
    title: 'Công việc',
    icon: 'ChartNoAxesCombined',
    children: [
      {
        title: 'Quản lý hiệu suất đội ngũ',
      },

      {
        title: 'Quản lý KPI',
      },

      {
        title: 'Quản lý công việc',
      },

      {
        title: 'Tài liệu',
      },

      {
        title: 'Bán hàng',
      },
    ],
  },

  {
    title: 'Báo cáo',
    icon: 'ChartNoAxesCombined',
    children: [
      {
        title: 'BC Khách hàng',
      },

      {
        title: 'BC Hoạt động bán hàng',
      },

      {
        title: 'BC CSKH',
      },

      {
        title: 'BC Bán hàng',
      },

      {
        title: 'BC công việc',
      },
    ],
  },
];

export default configSidebar;
