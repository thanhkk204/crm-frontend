import { TAG_LIGHT } from '@/constants/tag-light';

export const getBackgroundAndColor = (color?: string) => {
  return {
    backgroundColor: TAG_LIGHT.background[
      color as keyof typeof TAG_LIGHT.background
    ] as string,
    textColor: TAG_LIGHT.text[color as keyof typeof TAG_LIGHT.text] as string,
  };
};
