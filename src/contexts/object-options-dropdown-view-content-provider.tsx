/* eslint-disable react-refresh/only-export-components */
import type { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import type { FC, FormEvent, PropsWithChildren } from 'react';
import { createContext, use, useCallback, useMemo, useState } from 'react';

const ObjectOptionsDropdownViewContentContext = createContext<ObjectOptionsDropdownViewContentProviderValue>({
  handleConentChange: () => {},
});

type ObjectOptionsDropdownViewContentProviderProps = {
} & PropsWithChildren;

type ObjectOptionsDropdownViewContentProviderValue = {
  handleConentChange: (type?: CONTENT_TYPE_OPTIONS, e?: FormEvent<HTMLDivElement>) => void;
  currentContent?: CONTENT_TYPE_OPTIONS;
};

const ObjectOptionsDropdownViewContentProvider: FC<ObjectOptionsDropdownViewContentProviderProps> = ({ children }) => {
  const [currentContent, setCurrentContent] = useState<CONTENT_TYPE_OPTIONS | undefined>();

  const handleConentChange = useCallback((type?: CONTENT_TYPE_OPTIONS, e?: FormEvent<HTMLDivElement>) => {
    setCurrentContent(type);
    e?.preventDefault();
  }, []);

  const values = useMemo(() => {
    return { handleConentChange, currentContent };
  }, [handleConentChange, currentContent]);

  return (<ObjectOptionsDropdownViewContentContext value={values}>{children}</ObjectOptionsDropdownViewContentContext>);
};

export const useObjectOptionsDropdownViewContentProvider = () => use(ObjectOptionsDropdownViewContentContext);

export default ObjectOptionsDropdownViewContentProvider;
