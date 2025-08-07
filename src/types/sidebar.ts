import type { SidebarIconMapping } from '../configs/sidebar-icon-mapping';

export type KeySidebarMapping = keyof typeof SidebarIconMapping;

export type ISidebar<Key = KeySidebarMapping> = {
  title: string;
  path?: string;
  isHeader?: boolean;
  icon?: Key;
  children?: Omit<ISidebar<Key>, 'icon' | 'isHeader' | 'permissions'>[];
  // permissions?: IPermissionsObj[];
  isHidden?: boolean;
  isDisabled?: boolean;
  isAdvanced?: boolean;
  nameSingular?: string;
};

// & Partial<Pick<IPermissionsObj, "action" | "subject">>;

export type ISidebarActice = Omit<ISidebar<KeySidebarMapping>, 'children'> & {
  position?: number[];
};

export type findSidebarParams<T = ISidebarActice> = {
  slidebarArray: T[];
  newPathName?: string;
};
