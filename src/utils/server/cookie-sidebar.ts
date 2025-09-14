import { cookies } from 'next/headers';
import { SIDEBAR_TOGGLE } from '@/constants/app';

export const getSidebarToggleServer = async () => {
  return (await cookies()).get(SIDEBAR_TOGGLE)?.value === 'true';
};
