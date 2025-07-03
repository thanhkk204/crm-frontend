import type { JwtPayload } from 'jwt-decode';
import { jwtDecode } from 'jwt-decode';

export const jwtDecodeToken = <T>(token?: string): T | undefined => {
  try {
    return token ? jwtDecode<T>(token) : undefined;
  } catch {
    return undefined;
  }
};

export function isTokenExpired(token?: string): boolean {
  try {
    const { exp } = jwtDecodeToken<JwtPayload>(token) ?? {};
    if (!exp) {
      return true;
    }
    // Date.now() trả về ms, exp là giây
    return Date.now() >= exp * 1000;
  } catch {
    // Nếu decode lỗi → coi như hết hạn/không hợp lệ
    return true;
  }
}
