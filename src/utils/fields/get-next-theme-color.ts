import type { ThemeColor } from '@/types/record-fields/FieldMetadata';
import { MAIN_COLORS } from '@/types/record-fields/FieldMetadata';
import { isDefined } from '../isDefined';

export const getNextThemeColor = (currentColor?: ThemeColor): ThemeColor => {
  const ArrColors = Object.keys(MAIN_COLORS) as ThemeColor[];
  if (!isDefined(currentColor)) {
    return ArrColors[0] ?? 'green';
  }
  const currentColorIndex = ArrColors.findIndex(
    color => color === currentColor,
  );
  const nextColorIndex = (currentColorIndex + 1) % ArrColors.length;
  return ArrColors[nextColorIndex] as ThemeColor;
};
