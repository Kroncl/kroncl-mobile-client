import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export function Text({ style, children, ...props }: TextProps) {
  const theme = useTheme();
  
  return (
    <RNText 
      style={[
        styles.default,
        { 
          fontFamily: theme.typography.fonts.primary,
          color: theme.colors.text.primary,
        },
        style
      ]} 
      {...props}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
});