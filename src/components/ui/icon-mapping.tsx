import type { IDefaultIcon } from '@/types/default';
import type { FC, PropsWithChildren } from 'react';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import { useMemo } from 'react';

export type IconMappingProps = {
  icon?: keyof typeof SidebarIconMapping;
} & Omit<IDefaultIcon, 'ref'> & PropsWithChildren;

const IconMapping: FC<IconMappingProps> = ({ icon, children, ...props }) => {
  const Icon = useMemo(() => {
    return icon ? SidebarIconMapping[icon as keyof typeof SidebarIconMapping] : undefined;
  }, [icon]);
  return (
    <>
      {
        Icon && <Icon {...props} />
      }
      {!Icon && children}
    </>
  );
};

export default IconMapping;
