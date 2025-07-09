import type colors from 'tailwindcss/colors';

export enum ColorStyleType {
  BLUE = 'blue',
  GREEN = 'green',
  PURPLE = 'purple',
  INDIGO = 'indigo',
  ORANGE = 'orange',
  YELLOW = 'yellow',
  RED = 'red',
}

export type ColorPlayload = keyof typeof colors;
