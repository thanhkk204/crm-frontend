/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { FC, PropsWithChildren } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createContext, use, useCallback, useMemo } from 'react';

type ActiveTabProviderProps = {
  initValue?: string;
  initSubTab?: string;
} & PropsWithChildren;

type IValueProvider = {
  tab?: string;
  subTab?: string;
  handleTab: (value: string) => void;
  handleSubTab: (value: string) => void;
};

const ActiveTabContext = createContext<IValueProvider>({
  handleTab: () => { },
  handleSubTab: () => { },
});

const ActiveTabProvider: FC<ActiveTabProviderProps> = ({
  children,
  initValue,
  initSubTab,
}) => {
  const searchParams = useSearchParams();
  const tab = searchParams?.get('tab') || initValue;
  const subTab = searchParams?.get('sub') || initSubTab;
  const router = useRouter();

  const handleTab = useCallback((value: string) => {
    router.replace(`?tab=${value}`);
  }, []);

  const handleSubTab = useCallback(
    (value: string) => {
      router.replace(`?tab=${tab}&sub=${value}`);
    },
    [tab],
  );

  const values = useMemo(() => {
    return {
      tab,
      subTab,
      handleTab,
      handleSubTab,
    };
  }, [tab, subTab, handleTab, handleSubTab]);

  return <ActiveTabContext value={values}>{children}</ActiveTabContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useActiveTabProvider = () => use(ActiveTabContext);

export default ActiveTabProvider;
