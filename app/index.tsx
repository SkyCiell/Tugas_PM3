import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

export default function Home() {
  return (
    <LinearGradient
      colors={['#4f46e5', '#6366f1']}
      style={styles.container}
    >
      <Text style={styles.title}>PerpustakaanKu</Text>
      <Text style={styles.subtitle}>
        Baca. Pinjam. Nikmati cerita.
      </Text>

      <Pressable style={styles.primaryBtn} onPress={() => router.push('/books')}>
        <Text style={styles.primaryText}>📚 Jelajahi Buku</Text>
      </Pressable>

      <Pressable style={styles.secondaryBtn} onPress={() => router.push('/profile')}>
        <Text style={styles.secondaryText}>👤 Profil Saya</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 34, fontWeight: 'bold', color: '#fff' },
  subtitle: { color: '#e0e7ff', marginBottom: 40 },

  primaryBtn: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    width: 240,
    marginBottom: 15,
  },
  primaryText: { color: '#4f46e5', textAlign: 'center', fontWeight: '600' },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#c7d2fe',
    padding: 14,
    borderRadius: 16,
    width: 240,
  },
  secondaryText: { color: '#fff', textAlign: 'center' },
});
