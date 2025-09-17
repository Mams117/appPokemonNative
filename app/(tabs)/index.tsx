import axios from 'axios';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

interface PokemonBasic {
  name: string;
  url: string;
}

export default function Home() {
  const [pokemons, setPokemons] = useState<PokemonBasic[]>([]);
  const router = useRouter();

  useEffect(() => {
    axios.get('https://pokeapi.co/api/v2/pokemon?limit=30')
      .then(res => setPokemons(res.data.results))
      .catch(err => console.error('Error fetching Pokémon:', err));
  }, []);

  const getPokemonId = (url: string) => {
    const parts = url.split('/');
    return parts[parts.length - 2]; // El ID del Pokémon en la URL
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {pokemons.map((pokemon) => {
        const id = getPokemonId(pokemon.url);
        const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

        return (
          <TouchableOpacity
            key={pokemon.name}
            onPress={() => router.push({ pathname: '/pokemon/detalle', params: { name: pokemon.name } })}
            style={styles.card}
          >
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.name}>{pokemon.name}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 16,
  },
  name: {
    fontSize: 18,
    textTransform: 'capitalize',
    color: '#333',
  },
});

