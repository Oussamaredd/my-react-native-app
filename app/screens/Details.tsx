// app/screens/Details.tsx
import React from 'react';
import { StyleSheet, View, Text, Button, ScrollView } from 'react-native';
import { Film } from '../context/FilmContext';

interface DetailsProps {
  readonly route: {
    readonly params: {
      readonly film: Film;
    };
  };
  readonly navigation: {
    readonly goBack: () => void;
  };
}

export default function Details({ route, navigation }: DetailsProps) {
  const { film } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{film.title}</Text>

      <Text style={styles.label}>Rating:</Text>
      <Text style={styles.text}>{film.vote_average}</Text>

      <Text style={styles.label}>Overview:</Text>
      <Text style={styles.text}>{film.overview}</Text>

      <Text style={styles.label}>Release Date:</Text>
      <Text style={styles.text}>{film.release_date}</Text>

      <View style={styles.buttonContainer}>
        <Button title="Back" onPress={navigation.goBack} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10 },
  text: { fontSize: 16, marginBottom: 5 },
  buttonContainer: { marginTop: 20 },
});
