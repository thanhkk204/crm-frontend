import { joinPathParent } from './join-url';

export const joinPathAssets = (...arg: string[]) => {
  return joinPathParent('assets', ...arg);
};

export const joinPathImage = (...arg: string[]) => {
  return joinPathAssets('images', ...arg);
};
