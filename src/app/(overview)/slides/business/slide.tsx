import { View, StyleSheet, ViewStyle } from 'react-native';
import { Text } from '../../../../assets/components/Text';
import { useTheme } from '../../../../assets/theme/ThemeProvider';
import { OverviewSlideProps } from '../..';

export default function BusinessSlide({ style }: OverviewSlideProps) {
  const theme = useTheme();

  return (
    <View style={[styles(theme).wrapper, style]}>
      <Text style={styles(theme).title}>Business Slide</Text>
    </View>
  );
}

const styles = (theme: any) => StyleSheet.create({
  wrapper: {
    width: '100%',
    height: '100%',
    padding: 20,
    backgroundColor: theme.colors.black,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: theme.spacing[10],
    borderTopRightRadius: theme.spacing[10]
  },
  title: {
    fontSize: 24,
    color: theme.colors.white,
  },
});