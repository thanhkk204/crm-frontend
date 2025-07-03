import { routerPath } from '@/configs/router-path';

export const arrAuthPath = [routerPath.signIn, routerPath.forgotPassword];

export const arrPublicPath = [...arrAuthPath, '/.well-known'];
