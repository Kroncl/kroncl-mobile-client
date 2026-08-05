import { View, Text, ScrollView, Dimensions, StyleSheet, ViewStyle } from 'react-native';
import StartSlide from './slides/start/slide';
import BusinessSlide from './slides/business/slide';

const { height, width } = Dimensions.get('window');
const heightMinus100 = height - 100;

export interface OverviewSlideProps {
    style?: ViewStyle;
}

export default function HomeScreen() {
  return (
    <ScrollView
      pagingEnabled
      horizontal={false}
      showsVerticalScrollIndicator={false}
      style={styles.scroll}
    >
      <View style={{ height: heightMinus100, width }}>
        <StartSlide />
      </View>
      <View style={{ height, width }}>
        <BusinessSlide />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
});