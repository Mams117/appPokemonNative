import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { FIREBASE_AUTH } from '../../firebase/firebaseConfig';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const result = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
      console.log("✅ Login exitoso:", result.user);
      Alert.alert("Éxito", "Inicio de sesión correcto");
      router.replace('/'); // Redirige a las tabs (index.tsx)
    } catch (error: any) {
      console.error("❌ Error al iniciar sesión:", error.message);
      Alert.alert("Error", "Credenciales inválidas o problema de red.");
    }
  };

  return (
    <View style={{ padding: 24, flex: 1, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Iniciar Sesión</Text>

      <Text style={{ marginBottom: 6 }}>Correo electrónico</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="email@ejemplo.com"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20, borderRadius: 6 }}
      />

      <Text style={{ marginBottom: 6 }}>Contraseña</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="********"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20, borderRadius: 6 }}
      />

      <Button title="Ingresar" onPress={handleLogin} />
    </View>
  );
}
