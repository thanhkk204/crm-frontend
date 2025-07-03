import { ACCESS_TOKEN } from '@/constants/auth';
import { cookies } from 'next/headers';

export const getAccessTokenServer = async () => {
  return (await cookies()).get(ACCESS_TOKEN)?.value;
};
