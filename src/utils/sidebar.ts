import type { findSidebarParams, ISidebarActice } from '@/types/sidebar';
import configSidebar from '@/configs/sidebar-admin';
import { joinPathParent } from '@/utils/join-url';

export const renderListSidebar = (): ISidebarActice[] => {
  const newConfigSidebar = [...configSidebar];

  return newConfigSidebar?.reduce((total, current, index) => {
    const { children, isHeader, ...item } = current;
    if (isHeader) {
      return total;
    }
    const isChildren = children && children?.length > 0;
    const position = [index];
    const path = item?.path ?? '/';
    if (!isChildren) {
      total.push({
        ...item,
        path,
        position,
      });
    } else {
      children.forEach((child, indexChild) => {
        const pathChild = joinPathParent(path, child?.path ?? '/');
        total.push({
          ...child,
          path: pathChild,
          position: [...position, indexChild],
        });
      });
    }
    return total;
  }, [] as ISidebarActice[]);
};

// export const findConfigSildeBar = <T extends ISidebarActice>({
//   slidebarArray,
//   newPathName,
// }: findSidebarParams<T>): T | undefined => {
//   return slidebarArray.find((item) => {
//     const matchUrl = (newPathName ?? '').match(/^(.*?\/edit-[^/]+)\/.*$/);
//     const newUrl = matchUrl ? matchUrl?.[1] : newPathName;
//     return item?.path === newUrl;
//   });
// };

export const findConfigSildeBar = <T extends ISidebarActice>({
  slidebarArray,
  newPathName,
}: findSidebarParams<T>): T | undefined => {
  if (!newPathName || typeof newPathName !== 'string' || !Array.isArray(slidebarArray)) {
    return undefined;
  }

  const cleanPath = newPathName.split('?')[0]?.replace(/\/$/, '');

  if (!cleanPath) {
    return undefined;
  }

  const matchedItems = slidebarArray.filter(item =>
    item?.path && cleanPath.startsWith(item.path.replace(/\/$/, '')),
  );

  if (matchedItems.length === 0) {
    return undefined;
  }

  return matchedItems.reduce((prev, current) => {
    if (!prev?.path) {
      return current;
    }
    if (!current?.path) {
      return prev;
    }
    return current.path.length > prev.path.length ? current : prev;
  });
};
