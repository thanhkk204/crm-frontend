import { routerPath } from '@/configs/router-path';
import { joinPathParent } from '@/utils/join-url';

export const dynamicPaths = {
  customersTicket: joinPathParent(routerPath.customerCareTicket, '_', routerPath.overview),
  groupOverview: joinPathParent(routerPath.groupSubscribers, '_', routerPath.overview),

  objects: joinPathParent(routerPath.objects, '_'),
  roles: joinPathParent(routerPath.settingsRoles, '_'),
};
