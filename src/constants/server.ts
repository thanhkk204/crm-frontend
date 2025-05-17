import { Env } from '@/libs/Env';
import { joinPathParent } from '@/utils/join-url';

export const API_URL = Env.API_URL;
export const GRAPHQL_API_URL = joinPathParent(API_URL, 'graphql');
