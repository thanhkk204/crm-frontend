import type { IDefaultIcon } from '@/types/default';
import type { FC } from 'react';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import { useMemo } from 'react';

type IconMappingProps = {
  icon?: keyof typeof SidebarIconMapping;
} & Omit<IDefaultIcon, 'ref'>;

const IconMapping: FC<IconMappingProps> = ({ icon, ...props }) => {
  const Icon = useMemo(() => {
    return icon ? SidebarIconMapping[icon as keyof typeof SidebarIconMapping] : undefined;
  }, [icon]);
  return (
    <>
      {
        Icon && <Icon {...props} />
      }
    </>
  );
};

export default IconMapping;
