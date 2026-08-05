import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { borderRadius } from './borderRadius';
import { borderWidth } from './borderWidth';
import { sizes } from './sizes';

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  borderWidth,
  sizes
} as const;

export type Theme = typeof theme;

// Хелпер для создания стилей с типизацией
export const makeStyles = <T extends Record<string, any>>(
  styles: (theme: Theme) => T
) => {
  return (theme: Theme) => styles(theme);
};