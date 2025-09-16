import type { PropsWithChildren } from 'react';
import dynamic from 'next/dynamic';
import { ChatbotWidget } from '@/components/chatbot/chatbot-widget';
import { AiSuggestionProvider } from '@/contexts/ai-suggestion-provider';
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
          <AiSuggestionProvider>
            {children}
          </AiSuggestionProvider>
          <ChatbotWidget />
        </BaseTemplate>
      </ConfirmModalProvider>
    </ProtectedTemplate>
  );
}
