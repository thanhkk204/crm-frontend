import type { FC, PropsWithChildren } from 'react';
import SidebarToggleProvider from '@/contexts/sidebar-toggle-provider';
import ContentTemplate from './content-template';

type BaseTemplateProps = {
  sidebarInit?: boolean;
} & PropsWithChildren;

export const BaseTemplate: FC<BaseTemplateProps> = ({
  children,
  sidebarInit,
}) => {
  return (
    <SidebarToggleProvider initShow={sidebarInit}>
      <ContentTemplate>{children}</ContentTemplate>
    </SidebarToggleProvider>
  );
};
