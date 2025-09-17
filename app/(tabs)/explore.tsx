import axios from 'axios';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

interface TypeData {
  name: string;
  pokemon: { pokemon: { name: string } }[];
}

export default function EstadisticasPokemon() {
  const [types, setTypes] = useState<TypeData[]>([]);

  useEffect(() => {
    axios.get('https://pokeapi.co/api/v2/type')
      .then(async (res) => {
        const results = res.data.results;
        const promises = results.map((type: any) =>
          axios.get(type.url).then(r => r.data)
        );
        const typesData = await Promise.all(promises);
        setTypes(typesData);
      });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📊 Estadísticas por Tipo</Text>
      {types.map((type) => (
        <View key={type.name} style={styles.card}>
          <Text style={styles.typeName}>{type.name.toUpperCase()}</Text>
          <Text style={styles.count}>Cantidad de Pokémon: {type.pokemon.length}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  card: {
    width: '100%',
    padding: 16,
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
    marginBottom: 12,
  },
  typeName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  count: {
    fontSize: 16,
  },
});

