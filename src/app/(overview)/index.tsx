import { Link } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.grid}>
      <View style={styles.wrapper}>
        <Text style={styles.title}>
          <View>
            {/* <Text style={styles.subTitle}>Будущее</Text>автоматизации в ваших руках. */}
          </View>
        </Text>
        {/* <Text style={styles.description}>Управление компанией</Text> */}
        
        <View style={styles.actions}>
          <Link href='/' style={[styles.button, styles.contrast]}>
            <Text style={styles.buttonText}>
              Авторизоваться
            </Text>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  wrapper: {
    display: 'flex',
    width: '100%',
    padding: 20
  },
  title: {
    fontSize: 37,
    fontWeight: '400',
    lineHeight: 36,
    textAlign: 'center',
    fontFamily: 'Google-Sans',
    marginBottom: 20
  },
  subTitle: {
    // color: '#de8d8d',
  },
  description: {
    marginTop: 10,
    marginBottom: 10
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginTop: 10,
    marginBottom: 10,
    padding: 10
  },
  button: {
    fontFamily: 'Google-Sans',
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    paddingTop: 19,
    paddingBottom: 17,
    borderRadius: 30,
    fontSize: 16
  },
  buttonText: {
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonSubtitle: {
    width: '100%',
    fontWeight: 400,
    fontSize: 12
  },
  accent: {
    backgroundColor: '#5a74f9f9',
    borderColor: '#5a74f9f9',
    color: '#eee'
  },
  contrast: {
    backgroundColor: '#000',
    color: '#eee'
  }
});