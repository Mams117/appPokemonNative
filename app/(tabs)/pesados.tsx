import axios from 'axios';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

interface Pokemon {
  name: string;
  weight: number;
  sprites: { front_default: string };
}

export default function TopPesados() {
  const [topPesados, setTopPesados] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=100');
        const results = res.data.results;

        const details = await Promise.all(
          results.map((p: any) => axios.get(p.url).then(r => r.data))
        );

        const sorted = details
          .sort((a: Pokemon, b: Pokemon) => b.weight - a.weight)
          .slice(0, 10);

        setTopPesados(sorted);
      } catch (err) {
        console.error('Error al obtener los pokémon más pesados', err);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🏋️ Top 10 Pokémon Más Pesados</Text>
      {topPesados.map((p, index) => (
        <View key={p.name} style={styles.card}>
          <Text style={styles.rank}>#{index + 1}</Text>
          <Image source={{ uri: p.sprites.front_default }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{p.name.toUpperCase()}</Text>
            <Text style={styles.weight}>Peso: {p.weight}</Text>
          </View>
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
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6e6e6',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    width: '100%',
  },
  rank: {
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 10,
    width: 30,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  weight: {
    fontSize: 16,
  },
});
