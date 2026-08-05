export const colors = {
  // Основные
  primary: '#5a74f9f9',
  secondary: '#6c757d',
  success: '#28a745',
  danger: '#dc3545',
  warning: '#ffc107',
  info: '#17a2b8',
  
  // Нейтральные
  black: '#000000',
  white: '#ffffff',
  gray: {
    50: '#f8f9fa',
    100: '#f0f1f3',
    200: '#e0e0e0',
    300: '#bdbdbd',
    400: '#9e9e9e',
    500: '#757575',
    600: '#616161',
    700: '#424242',
    800: '#212121',
    900: '#121212',
  },
  
  // Брендовые
  brand: '#4A90E2',
  accent: '#FF6B6B',
  leader: '#FFD93D',
  contrast: '#000000',
  
  // Фоновые
  background: '#ffffff',
  surface: '#f5f5f5',
  
  // Текстовые
  text: {
    primary: '#212121',
    secondary: '#757575',
    disabled: '#bdbdbd',
    inverse: '#ffffff',
  },
  
  // Границы
  border: '#e0e0e0',
  divider: '#f0f1f3',
} as const;

export type Colors = typeof colors;