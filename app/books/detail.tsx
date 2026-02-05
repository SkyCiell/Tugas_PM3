import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

export default function Detail() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Goodbye%2C_Eri_cover.jpg',
        }}
        style={styles.cover}
      />

      <View style={styles.panel}>
        <Text style={styles.title}>Goodbye, Eri</Text>
        <Text style={styles.meta}>Tatsuki Fujimoto • Manga</Text>

        <Pressable style={styles.button}>
          <Text style={styles.btnText}>Pinjam Buku</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  cover: { width: '100%', height: 420 },
  panel: {
    backgroundColor: '#fff',
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  meta: { color: '#64748b', marginVertical: 6 },
  button: {
    backgroundColor: '#4f46e5',
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
  },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});
