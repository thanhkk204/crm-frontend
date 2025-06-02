import type { ISidebar } from '@/types/sidebar';
import { routerPath } from './router-path';

const configSidebar: ISidebar[] = [
  {
    title: 'pages.overview',
    icon: 'DashboardIcon',
    path: routerPath.home,
  },

  {
    title: 'pages.customers',
    icon: 'IconUsers',
    children: [
      {
        title: 'pages.customer_list',
        path: routerPath.customers,
      },

      {
        title: 'pages.customers_not_purchased',
        path: routerPath.notPurchasedCustomer,
      },

      {
        title: 'pages.customers_purchased',
        path: routerPath.purchasedCustomer,
      },

      {
        title: 'pages.customer_care',
        path: routerPath.customerCare,
        children: [
          {
            title: 'pages.customer_care_ticket',
            path: routerPath.customerCareTicket,
            isHidden: true,
          },
        ],
      },
    ],
  },

  // {
  //   title: 'pages.sales_activities',
  //   icon: 'ActivitiesIcon',
  //   children: [
  //     {
  //       title: 'pages.call_center',
  //       path: routerPath.templateEmail,
  //     },

  //     {
  //       title: 'pages.sales_campaigns',
  //       path: routerPath.templateEmail,
  //     },

  //     {
  //       title: 'pages.multi_channel_chat_management',
  //       path: routerPath.templateEmail,
  //     },

  //     {
  //       title: 'pages.zalo_marketing',
  //       path: routerPath.templateEmail,
  //     },

  //     {
  //       title: 'pages.email_marketing',
  //       path: routerPath.templateEmail,
  //     },

  //     {
  //       title: 'pages.landing',
  //       path: routerPath.templateEmail,
  //     },
  //   ],
  // },

  // {
  //   title: 'pages.tasks',
  //   icon: 'HelphoneIcon',
  //   children: [
  //     {
  //       title: 'pages.team_performance_management',
  //     },

  //     {
  //       title: 'pages.kpi_management',
  //     },

  //     {
  //       title: 'pages.task_management',
  //     },

  //     {
  //       title: 'pages.documents',
  //     },

  //     {
  //       title: 'pages.sales',
  //     },
  //   ],
  // },

  // {
  //   title: 'pages.reports',
  //   icon: 'ReportIcon',
  //   children: [
  //     {
  //       title: 'pages.customer_report',
  //     },

  //     {
  //       title: 'pages.sales_activity_report',
  //     },

  //     {
  //       title: 'pages.customer_care_report',
  //     },

  //     {
  //       title: 'pages.sales_report',
  //     },

  //     {
  //       title: 'pages.task_report',
  //     },
  //   ],
  // },

  {
    title: 'pages.settings',
    icon: 'IconSettings',
    children: [
      {
        title: 'Profile',
        path: routerPath.settingsProfile,
      },

      {
        title: 'Experience',
        path: routerPath.settingsExperience,
      },

      {
        title: 'Accounts',
      },

      {
        title: 'General',
        path: routerPath.settingsWorkspace,
      },

      {
        title: 'Members',
        path: routerPath.settingsWorkspaceMembers,
      },

      {
        title: 'Roles',
        path: routerPath.settingsRoles,
      },

      {
        title: 'Data model',
      },

      {
        title: 'Integrations',
      },

      {
        title: 'Admin Panel',
      },

      {
        title: 'Lab',
      },

      {
        title: 'Releases',
      },
    ],
  },
];

export default configSidebar;
