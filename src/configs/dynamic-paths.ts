import { routerPath } from '@/configs/router-path';
import { joinPathParent } from '@/utils/join-url';

export const dynamicPaths = {
  customersTicket: joinPathParent(
    routerPath.customerCareTicket,
    '_',
    routerPath.overview,
  ),
  groupOverview: joinPathParent(
    routerPath.groupSubscribers,
    '_',
    routerPath.overview,
  ),

  objects: joinPathParent(routerPath.objects, '_'),
  roles: joinPathParent(routerPath.settingsRoles, '_'),
  settingsIntegrations: joinPathParent(routerPath.settingsIntegrations, '_'),
  settingsIntegrationsNew: joinPathParent(
    routerPath.settingsIntegrations,
    '_',
    'new',
  ),

  settingObjects: joinPathParent(routerPath.settingsObjects, '_'),
  settingObjectsField: joinPathParent(routerPath.settingsObjects, '_', '_'),

  objectView: joinPathParent(routerPath.objects, `_?viewId=_`),

  settingTab: joinPathParent(`${routerPath.settings}?tab=_&sub=_`),
  workTab: joinPathParent(`${routerPath.workManagement}?tab=_`),
};
