import { SIDEBAR_TOGGLE } from '@/constants/app';
import { cookies } from 'next/headers';

export const getSidebarToggleServer = async () => {
  return (await cookies()).get(SIDEBAR_TOGGLE)?.value === 'true';
};
