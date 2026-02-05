import { View, Text, StyleSheet } from 'react-native';
import { books } from '../data/books';

export default function Borrow() {
  const borrowed = books.filter((b) => !b.available);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buku Dipinjam</Text>

      {borrowed.length === 0 ? (
        <Text style={styles.text}>Belum ada buku yang dipinjam</Text>
      ) : (
        borrowed.map((b) => (
          <Text key={b.id} style={styles.book}>
            • {b.title}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  text: { color: '#666' },
  book: { marginTop: 6, fontSize: 14 },
});
