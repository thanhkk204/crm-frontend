/* eslint-disable react-refresh/only-export-components */
import type { FC, FormEvent, PropsWithChildren } from 'react';
import type { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { createContext, use, useCallback, useMemo, useState } from 'react';
import { RecordGroupSort } from '@/types/filter/record-group-sort';

const ObjectOptionsDropdownViewContentContext
  = createContext<ObjectOptionsDropdownViewContentProviderValue>({
    handleContentChange: () => {},
    handleObjectContentChange: () => {},
  });

type ObjectOptionsDropdownViewContentProviderProps = {} & PropsWithChildren;

type ObjectOptionsDropdownViewContentProviderValue = {
  handleContentChange: (
    type?: CONTENT_TYPE_OPTIONS,
    e?: FormEvent<HTMLDivElement>,
  ) => void;
  currentContent?: CONTENT_TYPE_OPTIONS;
  handleObjectContentChange: (
    object?: IObjectContentPayload,
    e?: FormEvent<HTMLDivElement>,
  ) => void;
  objectContent?: IObjectContentPayload;
};

type IObjectContentPayload = {
  isHidenEmptyGroup?: boolean;
  sort?: RecordGroupSort;
};

const ObjectOptionsDropdownViewContentProvider: FC<
  ObjectOptionsDropdownViewContentProviderProps
> = ({ children }) => {
  const [currentContent, setCurrentContent] = useState<
    CONTENT_TYPE_OPTIONS | undefined
  >();
  const [objectContent, setObjectConent] = useState<
    IObjectContentPayload | undefined
  >({
    isHidenEmptyGroup: false,
    sort: RecordGroupSort.Manual,
  });

  const handleObjectContentChange = useCallback(
    (object?: IObjectContentPayload, e?: FormEvent<HTMLDivElement>) => {
      setObjectConent({ ...objectContent, ...object });
      e?.preventDefault();
    },
    [objectContent],
  );

  const handleContentChange = useCallback(
    (type?: CONTENT_TYPE_OPTIONS, e?: FormEvent<HTMLDivElement>) => {
      setCurrentContent(type);
      e?.preventDefault();
    },
    [],
  );

  const values = useMemo(() => {
    return {
      handleContentChange,
      currentContent,
      handleObjectContentChange,
      objectContent,
    };
  }, [
    handleContentChange,
    currentContent,
    handleObjectContentChange,
    objectContent,
  ]);

  return (
    <ObjectOptionsDropdownViewContentContext value={values}>
      {children}
    </ObjectOptionsDropdownViewContentContext>
  );
};

export const useObjectOptionsDropdownViewContentProvider = () =>
  use(ObjectOptionsDropdownViewContentContext);

export default ObjectOptionsDropdownViewContentProvider;
