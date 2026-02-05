import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { books } from '../data/books';

export default function BookDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <View style={styles.container}>
        <Text>Buku tidak ditemukan</Text>
      </View>
    );
  }

  const handleBorrow = () => {
    if (!book.available) {
      Alert.alert('Gagal', 'Buku sedang dipinjam');
      return;
    }

    book.available = false;
    Alert.alert('Berhasil', 'Buku berhasil dipinjam');
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>Penulis: {book.author}</Text>
      <Text style={styles.meta}>Genre: {book.genre}</Text>
      <Text style={styles.meta}>Tahun: {book.year}</Text>

      <Text style={styles.section}>Sinopsis</Text>
      <Text style={styles.synopsis}>{book.synopsis}</Text>

      <Text
        style={[
          styles.status,
          { color: book.available ? 'green' : 'red' },
        ]}
      >
        Status: {book.available ? 'Tersedia' : 'Sedang Dipinjam'}
      </Text>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: book.available ? '#2ecc71' : '#bdc3c7' },
        ]}
        onPress={handleBorrow}
        disabled={!book.available}
      >
        <Text style={styles.buttonText}>
          {book.available ? 'Pinjam Buku' : 'Tidak Tersedia'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
  author: { fontSize: 14, marginTop: 4 },
  meta: { fontSize: 13, color: '#555', marginTop: 2 },
  section: { marginTop: 16, fontWeight: 'bold' },
  synopsis: { fontSize: 14, marginTop: 6, lineHeight: 20 },
  status: { marginTop: 15, fontWeight: '600' },
  button: {
    marginTop: 20,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
