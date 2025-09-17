import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { Alert, Button, Text, View } from 'react-native';
import { FIREBASE_AUTH } from '../../firebase/firebaseConfig';

export default function Profile() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(FIREBASE_AUTH);
      router.replace('/auth/login');
    } catch (error) {
      Alert.alert("Error", "No se pudo cerrar sesión.");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Perfil del Usuario</Text>
      <Button title="Cerrar sesión" onPress={handleLogout} />
    </View>
  );
}
