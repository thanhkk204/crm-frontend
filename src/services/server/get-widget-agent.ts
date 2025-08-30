import type {
  GetWidgetAgentQuery,
  WidgetAgentSettings,
} from '@/generated/graphql';
import { getAccessTokenServer } from '@/utils/server/cookie-server';
import { GET_WIDGET_AGENT } from '../graphql/chatbot/queries/get-widget-agent';
import { apolloServerQuery } from './apollo-server-query';

export const getWidgetAgent = async (): Promise<
  WidgetAgentSettings | undefined
> => {
  const token = await getAccessTokenServer();
  const data = await apolloServerQuery<GetWidgetAgentQuery | undefined>({
    queryOptions: {
      query: GET_WIDGET_AGENT,
      fetchPolicy: 'no-cache',
    },
    token,
  });
  return data?.data?.getWidgetAgent ?? undefined;
};
