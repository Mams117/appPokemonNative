import axios from 'axios';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';

interface Pokemon {
  name: string;
  weight: number;
  height: number;
  sprites: {
    front_default: string;
  };
  types: { type: { name: string } }[];
}

export default function Detalle() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [data, setData] = useState<Pokemon | null>(null);

  useEffect(() => {
    if (name) {
      axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then(res => setData(res.data))
        .catch(err => console.error("Error al cargar Pokémon:", err));
    }
  }, [name]);

  if (!data) {
    return <Text style={{ padding: 20 }}>Cargando...</Text>;
  }

  return (
    <View style={{ alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, textTransform: 'capitalize' }}>{data.name}</Text>
      <Image source={{ uri: data.sprites.front_default }} style={{ width: 150, height: 150 }} />
      <Text>Peso: {data.weight}</Text>
      <Text>Altura: {data.height}</Text>
      <Text>Tipo(s): {data.types.map(t => t.type.name).join(', ')}</Text>
    </View>
  );
}
