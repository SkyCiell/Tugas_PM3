import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { books } from '../data/books';

export default function Books() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/books/${item.id}`)}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.author}>{item.author}</Text>

            <Text
              style={[
                styles.status,
                { color: item.available ? 'green' : 'red' },
              ]}
            >
              {item.available ? 'Tersedia' : 'Sedang Dipinjam'}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    backgroundColor: '#f1f2f6',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: { fontSize: 16, fontWeight: 'bold' },
  author: { fontSize: 13, color: '#555' },
  status: { marginTop: 6, fontWeight: '600' },
});
