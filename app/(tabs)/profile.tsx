import { View, Text, StyleSheet } from 'react-native';

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Perpustakaan Nusantara</Text>
      <Text style={styles.info}>📍 Indonesia</Text>
      <Text style={styles.info}>📚 1200+ Buku</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 20, fontWeight: 'bold' },
  info: { fontSize: 14, color: '#555', marginTop: 6 },
});
