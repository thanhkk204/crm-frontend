import type { GetCurrentUserQuery } from '@/generated/graphql';

export type ICurrentUser = GetCurrentUserQuery['currentUser'];
