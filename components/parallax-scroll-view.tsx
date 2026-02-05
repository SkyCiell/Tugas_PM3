import { View, Text, StyleSheet, Image } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Goodbye, Eri</Text>
        <Text style={styles.subtitle}>
          Manga emosional karya Tatsuki Fujimoto
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>📖 Rekomendasi Minggu Ini</Text>

        <View style={styles.row}>
          <Image
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Goodbye%2C_Eri_cover.jpg',
            }}
            style={styles.cover}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.bookTitle}>Goodbye, Eri</Text>
            <Text style={styles.meta}>Drama • Manga</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },

  hero: {
    padding: 25,
    backgroundColor: '#4f46e5',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { color: '#e0e7ff', marginTop: 6 },

  card: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 6,
  },

  section: { fontWeight: '600', marginBottom: 10 },

  row: { flexDirection: 'row', alignItems: 'center' },
  cover: { width: 80, height: 120, borderRadius: 12, marginRight: 15 },

  bookTitle: { fontWeight: 'bold', fontSize: 16 },
  meta: { color: '#64748b' },
});
File: perpustakaan-app/app/book/index.tsx