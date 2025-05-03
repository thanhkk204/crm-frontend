'use client';
import type { IValueSidebarToggle } from '@/types/cookie';
import type {
  FC,
  PropsWithChildren,
} from 'react';
import { SIDEBAR_SIZE_COLLAPSED, SIDEBAR_SIZE_EXPANDED } from '@/constants/app';
import { setCookieSidebarToggle } from '@/utils/cookie/sidebar-toggle.helper';
import {
  createContext,
  use,
  useCallback,
  useMemo,
  useState,
} from 'react';

const SidebarToggle = createContext<IValueSidebarToggle>({
  handleToggle: () => {},
  isCollapsed: false,
  size: SIDEBAR_SIZE_EXPANDED,
  handleCheckMobile: () => {},
});

type SidebarToggleProviderProps = {
  initShow?: boolean;
} & PropsWithChildren;

const SidebarToggleProvider: FC<SidebarToggleProviderProps> = ({
  children,
  initShow,
}) => {
  const [isToggle, setIsToggle] = useState(!!initShow);

  const handleToggle = useCallback(() => {
    const newToggle = !isToggle;
    setIsToggle(newToggle);
    setCookieSidebarToggle({ data: newToggle?.toString() });
  }, [isToggle]);

  const handleCheckMobile = useCallback(() => {
    // const isMobile = checkSizeMobile();
    // if (!isMobile) {
    //   return;
    // }
    handleToggle();
  }, [handleToggle]);

  const values = useMemo(
    (): IValueSidebarToggle => ({
      handleToggle,
      isCollapsed: isToggle,
      size: isToggle ? SIDEBAR_SIZE_COLLAPSED : SIDEBAR_SIZE_EXPANDED,
      handleCheckMobile,
    }),
    [handleToggle, isToggle, handleCheckMobile],
  );

  // useLayoutEffect(() => {
  //   const isMobile = checkSizeMobile();
  //   if (!isMobile) {
  //     return;
  //   }
  //   setIsToggle(isMobile);
  // }, []);

  return (
    <SidebarToggle value={values}>{children}</SidebarToggle>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSidebarToggle = () => use(SidebarToggle);

export default SidebarToggleProvider;
