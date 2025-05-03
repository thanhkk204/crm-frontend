export type ISetCookie = {
  key: string;
  data: string;
  expiresIn?: number | Date;
};

export type ISetCookieExtend = { } & Omit<ISetCookie, 'key'>;

export type IValueSidebarToggle = {
  handleToggle: () => void;
  isCollapsed: boolean;
  size: number;
  handleCheckMobile: () => void;
};
