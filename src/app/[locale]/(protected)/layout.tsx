import { AuthProvider } from '@/contexts/auth-provider';
import { fetchCurrentUser } from '@/services/server/fetch-current-user';
import { BaseTemplate } from '@/templates/base-template';
import { getSidebarToggleServer } from '@/utils/server/cookie-sidebar';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const current = await fetchCurrentUser();
  const value = await getSidebarToggleServer();

  return (
    <AuthProvider user={current}>
      <BaseTemplate sidebarInit={value}>
        {props.children}
      </BaseTemplate>
    </AuthProvider>

  );
}
