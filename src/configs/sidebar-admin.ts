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

  {
    title: 'pages.sales_activities',
    icon: 'ActivitiesIcon',
    path: routerPath.salesActivities,
  },

  {
    title: 'pages.order_management',
    icon: 'ReportIcon',
    path: routerPath.orderManagement,
  },

  {
    title: 'Facebook',
    icon: 'IconFlag',
    path: routerPath.facebook,
  },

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
        path: routerPath.settingsAccounts,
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
        path: routerPath.settingsObjects,
      },

      {
        title: 'Integrations',
        path: routerPath.settingsIntegrations,
      },

      {
        title: 'Admin Panel',
        path: routerPath.settingsAdminPanel,
      },

      {
        title: 'Lab',
        path: routerPath.settingsLab,
      },

      {
        title: 'Security',
        path: routerPath.settingsSecurity,
        isAdvanced: true,
      },

      {
        title: 'API',
        path: routerPath.settingsAPIs,
        isAdvanced: true,
      },

      {
        title: 'Webhooks',
        path: routerPath.settingWebhooks,
        isAdvanced: true,
      },
    ],
  },

  {
    title: 'pages.organization',
    icon: 'IconSettings',
    path: routerPath.organization,
  },
];

export default configSidebar;
