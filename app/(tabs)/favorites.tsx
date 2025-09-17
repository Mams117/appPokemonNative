import { Text, View } from 'react-native';

export default function Favorites() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Favoritos (próximamente con Firestore)</Text>
    </View>
  );
}
