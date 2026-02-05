import { View, Text, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Perpustakaan Digital</Text>
      <Text style={styles.subtitle}>
        Baca, pinjam, dan jelajahi buku favoritmu
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 10 },
});
