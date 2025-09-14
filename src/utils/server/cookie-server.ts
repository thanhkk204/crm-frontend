import { cookies } from 'next/headers';
import { ACCESS_TOKEN } from '@/constants/auth';

export const getAccessTokenServer = async () => {
  return (await cookies()).get(ACCESS_TOKEN)?.value;
};
