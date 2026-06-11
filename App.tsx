import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AuthProvider from './providers/AuthProvider';
import Login from './page/Login';
import Navegacion from './components/Navegacion';
import { useAuth } from './providers/AuthProvider';

function ContenidoApp() {
  const { usuario } = useAuth();

  if (!usuario) {
    return <Login />;
  }

  return <Navegacion />;
}

export default function App() {
  return (
    <AuthProvider>
      <View style={styles.container}>
        <StatusBar style="auto" />
        <ContenidoApp />
      </View>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
