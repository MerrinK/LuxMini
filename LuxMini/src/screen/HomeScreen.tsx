import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen(_props: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.heading}>Home</Text>
      <Text style={styles.body}>
        Welcome to LuxMini. Your main content will live here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  heading: {
    color: '#CBB0A2',
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 12,
  },
  body: {
    color: '#9A8A80',
    fontSize: 16,
    lineHeight: 24,
  },
});

export default HomeScreen;