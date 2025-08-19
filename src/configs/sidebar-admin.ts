import type { ISidebar } from '@/types/sidebar';
import { OBJECTS_HARD } from '@/constants/object';
import { routerPath } from './router-path';

const configSidebar: ISidebar[] = [
  {
    title: 'pages.overview',
    icon: 'IconLayoutDashboard',
    path: routerPath.home,
  },

  {
    title: 'pages.sales_activities',
    icon: 'IconTarget',
    path: routerPath.salesActivities,
    nameSingular: OBJECTS_HARD.OPPORTUNITIES,
  },

  {
    title: 'Chăm sóc khách hàng',
    icon: 'IconUserCheck',
    path: routerPath.customers,
  },

  {
    title: 'pages.order_management',
    icon: 'IconShoppingCart',
    path: routerPath.orderManagement,
  },

  {
    title: 'Quản lý công việc',
    icon: 'IconCheckbox',
    path: routerPath.workManagement,
    nameSingular: OBJECTS_HARD.TASKS,
  },

  // {
  //   title: 'Quản lý leads',
  //   icon: 'IconUsersGroup',
  //   path: routerPath.leads,
  // },

  {
    title: 'Báo cáo',
    icon: 'IconChartBar',
    path: routerPath.reportManagement,
  },

  {
    title: 'Cài đặt',
    icon: 'IconSettings',
    path: routerPath.settings,
  },

  // {
  //   title: 'pages.settings',
  //   icon: 'IconSettings',
  //   children: [
  //     {
  //       title: 'Profile',
  //       path: routerPath.settingsProfile,
  //     },

  //     {
  //       title: 'Experience',
  //       path: routerPath.settingsExperience,
  //     },

  //     {
  //       title: 'Accounts',
  //       path: routerPath.settingsAccounts,
  //     },

  //     {
  //       title: 'General',
  //       path: routerPath.settingsWorkspace,
  //     },

  //     {
  //       title: 'Members',
  //       path: routerPath.settingsWorkspaceMembers,
  //     },

  //     {
  //       title: 'Roles',
  //       path: routerPath.settingsRoles,
  //     },

  //     {
  //       title: 'Data model',
  //       path: routerPath.settingsObjects,
  //     },

  //     {
  //       title: 'Integrations',
  //       path: routerPath.settingsIntegrations,
  //     },

  //     {
  //       title: 'Admin Panel',
  //       path: routerPath.settingsAdminPanel,
  //     },

  //     {
  //       title: 'Lab',
  //       path: routerPath.settingsLab,
  //     },

  //     {
  //       title: 'Security',
  //       path: routerPath.settingsSecurity,
  //       isAdvanced: true,
  //     },

  //     {
  //       title: 'API',
  //       path: routerPath.settingsAPIs,
  //       isAdvanced: true,
  //     },

  //     {
  //       title: 'Webhooks',
  //       path: routerPath.settingWebhooks,
  //       isAdvanced: true,
  //     },
  //   ],
  // },
];

export default configSidebar;
