import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cà phê miệt vườn</Text>
      <Text style={styles.sub}>Chào mừng bạn đến với cà phê miệt vườn!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f7' },
  title: { fontSize: 32, fontWeight: '700' },
  sub: { marginTop: 8, color: '#007a08' },
});
