import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.gradient}>
        <View style={styles.box}>
          <Text style={styles.title}>Representante lindo fofo e querido</Text>
          <Text style={styles.subtitle}>3º Bimestre</Text>
          <Text style={styles.recovery}>Recuperação</Text>
        </View>
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#001483ff',
    flex: 1,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'linear-gradient(180deg, #6dd5ed 0%, #2193b0 100%)',
    // fallback para gradiente simples
    background: 'linear-gradient(180deg, #6dd5ed 0%, #2193b0 100%)',
  },
  box: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2193b0',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  recovery: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});
