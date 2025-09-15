import type { PropsWithChildren } from 'react';
import dynamic from 'next/dynamic';
import { ChatbotWidget } from '@/components/chatbot/chatbot-widget';
import { BaseTemplate } from '@/templates/base-template';
import ProtectedTemplate from '@/templates/protected-template';
import { getSidebarToggleServer } from '@/utils/server/cookie-sidebar';

const ConfirmModalProvider = dynamic(
  () => import('@/contexts/confirm-modal-provider'),
);

export default async function Layout({ children }: PropsWithChildren) {
  const value = await getSidebarToggleServer();
  return (
    <ProtectedTemplate>
      <ConfirmModalProvider>
        <BaseTemplate sidebarInit={value}>
          {children}
          <ChatbotWidget />
        </BaseTemplate>
      </ConfirmModalProvider>
    </ProtectedTemplate>
  );
}
