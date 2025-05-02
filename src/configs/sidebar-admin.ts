import type { ISidebar } from '@/types/sidebar';
import { routerPath } from './router-path';

const configSidebar: ISidebar[] = [
  {
    title: 'pages.overview',
    icon: 'UsersRound',
  },

  {
    title: 'pages.customers',
    icon: 'CalendarCheck',
    children: [
      {
        title: 'pages.customer_list',
        path: routerPath.scheduleEmail,
      },

      {
        title: 'pages.customers_not_purchased',
        path: routerPath.historySendEmail,
      },

      {
        title: 'pages.customers_purchased',
        path: routerPath.historySendEmail,
      },

      {
        title: 'pages.customer_care',
        path: routerPath.historySendEmail,
      },
    ],
  },

  {
    title: 'pages.sales_activities',
    icon: 'LayoutTemplate',
    children: [
      {
        title: 'pages.call_center',
        path: routerPath.templateEmail,
      },

      {
        title: 'pages.sales_campaigns',
        path: routerPath.templateEmail,
      },

      {
        title: 'pages.multi_channel_chat_management',
        path: routerPath.templateEmail,
      },

      {
        title: 'pages.zalo_marketing',
        path: routerPath.templateEmail,
      },

      {
        title: 'pages.email_marketing',
        path: routerPath.templateEmail,
      },

      {
        title: 'pages.landing',
        path: routerPath.templateEmail,
      },
    ],
  },

  {
    title: 'pages.tasks',
    icon: 'ChartNoAxesCombined',
    children: [
      {
        title: 'pages.team_performance_management',
      },

      {
        title: 'pages.kpi_management',
      },

      {
        title: 'pages.task_management',
      },

      {
        title: 'pages.documents',
      },

      {
        title: 'pages.sales',
      },
    ],
  },

  {
    title: 'pages.reports',
    icon: 'ChartNoAxesCombined',
    children: [
      {
        title: 'pages.customer_report',
      },

      {
        title: 'pages.sales_activity_report',
      },

      {
        title: 'pages.customer_care_report',
      },

      {
        title: 'pages.sales_report',
      },

      {
        title: 'pages.task_report',
      },
    ],
  },
];

export default configSidebar;
