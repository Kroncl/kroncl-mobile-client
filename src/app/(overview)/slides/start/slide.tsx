import { View, StyleSheet, ViewStyle } from 'react-native';
import { Link } from 'expo-router';
import { Text } from '../../../../assets/components/Text';
import { useTheme } from '../../../../assets/theme/ThemeProvider';
import { OverviewSlideProps } from '../..';
import { theme } from '../../../../assets/theme';

export default function StartSlide({ style }: OverviewSlideProps) {
  const theme = useTheme();

  return (
    <View style={[styles.wrapper, style]}>
        <Text style={styles.title}>Управление компанией.</Text>
        <View style={styles.actions}>
            <Link href='/' style={[styles.button, styles.contrast]}>
            <Text style={styles.buttonText}>Авторизоваться</Text>
            </Link>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: '100%',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    textAlign: 'center',
    margin: theme.spacing[4],
    fontSize: theme.typography.sizes['4xl'],
    lineHeight: theme.typography.lineHeights['2xl'],
    fontWeight: theme.typography.weights.regular
  },

  actions: {
    flexDirection: 'column',
    gap: 10,
    marginTop: 10,
    marginBottom: 10,
    padding: 10,
    width: '100%',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    paddingTop: 19,
    paddingBottom: 17,
    borderRadius: 30,
    width: '100%',
    backgroundColor: theme.colors.primary,
    textAlign: 'center'
  },
  buttonText: {
    color: theme.colors.white,
  },
  contrast: {
    backgroundColor: theme.colors.primary,
  },
});