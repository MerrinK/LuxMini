import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

function WelcomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 24) },
      ]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Image
          source={require('../logo/logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="LuxMini logo"
        />
        <Text style={styles.title}>LuxMini</Text>
        <Text style={styles.subtitle}>
          A refined experience, crafted for you.
        </Text>
      </View>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.replace('Home')}
        accessibilityRole="button"
        accessibilityLabel="Continue to home">
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 28,
    justifyContent: 'space-between',
    paddingBottom: 32,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
  },
  title: {
    color: '#CBB0A2',
    fontSize: 32,
    fontWeight: '600',
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  subtitle: {
    color: '#9A8A80',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 280,
  },
  button: {
    backgroundColor: '#CBB0A2',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#000000',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default WelcomeScreen;