'use client';
import type { WidgetAgentSettings } from '@/generated/graphql';
import type { FC, PropsWithChildren } from 'react';
import { createContext, use, useMemo } from 'react';

type WidgetAgentProviderProps = {
  widgetAgent?: WidgetAgentSettings;
} & PropsWithChildren;

type WidgetAgentProviderValue = {
  widgetAgent: Partial<WidgetAgentSettings>;
};

const WidgetAgentContext = createContext<WidgetAgentProviderValue>({
  widgetAgent: {},
});

const WidgetAgentProvider: FC<WidgetAgentProviderProps> = ({
  children,
  widgetAgent,
}) => {
  const values = useMemo(() => {
    return { widgetAgent: widgetAgent ?? {} };
  }, [widgetAgent]);
  return <WidgetAgentContext value={values}>{children}</WidgetAgentContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useGetWidgetAgentProvider = () => use(WidgetAgentContext);

export default WidgetAgentProvider;
