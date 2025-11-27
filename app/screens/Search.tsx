// app/screens/Search.tsx
import React, { useContext, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { FilmContext, Film } from '../context/FilmContext';

interface SearchProps {
  readonly navigation: any; // can be refined with React Navigation types later
}

export default function Search({ navigation }: Readonly<SearchProps>) {
  const { films, addFilm, updateFilm, deleteFilm } = useContext(FilmContext);
  const [searchedText, setSearchedText] = useState('');
  const [view, setView] = useState<'list' | 'add' | 'edit'>('list');
  const [editId, setEditId] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [voteAverage, setVoteAverage] = useState('');
  const [overview, setOverview] = useState('');
  const [releaseDate, setReleaseDate] = useState('');

  const filteredFilms = films.filter((film: Film) =>
    film.title.toLowerCase().includes(searchedText.toLowerCase())
  );

  const resetForm = () => {
    setTitle('');
    setVoteAverage('');
    setOverview('');
    setReleaseDate('');
    setEditId(null);
  };

  const handleAdd = () => {
    if (!title.trim()) return alert('Title required');
    addFilm({
      id: Date.now(),
      title,
      vote_average: Number.parseFloat(voteAverage) || 0,
      overview,
      release_date: releaseDate,
    });
    resetForm();
    setView('list');
  };

  const handleUpdate = () => {
    if (!editId) return;
    updateFilm(editId, {
      id: editId,
      title,
      vote_average: Number.parseFloat(voteAverage) || 0,
      overview,
      release_date: releaseDate,
    });
    resetForm();
    setView('list');
  };

  const startEdit = (film: Film) => {
    setTitle(film.title);
    setVoteAverage(film.vote_average.toString());
    setOverview(film.overview);
    setReleaseDate(film.release_date);
    setEditId(film.id);
    setView('edit');
  };

  const renderFilm = (film: Film) => (
    <View key={film.id} style={styles.filmContainer}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Details', { film })}
        style={styles.filmContent}
      >
        <Text style={styles.titleText}>{film.title}</Text>
        <Text style={styles.voteText}>Rating: {film.vote_average}</Text>
        <Text numberOfLines={2} style={styles.overviewText}>
          {film.overview}
        </Text>
        <Text style={styles.releaseText}>Released: {film.release_date}</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <Button title="Update" onPress={() => startEdit(film)} />
        <Button title="Delete" color="red" onPress={() => deleteFilm(film.id)} />
      </View>
    </View>
  );

  if (view !== 'list') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.formTitle}>
          {view === 'edit' ? 'Edit Film' : 'Add Film'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Rating"
          value={voteAverage}
          onChangeText={setVoteAverage}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Overview"
          value={overview}
          onChangeText={setOverview}
        />
        <TextInput
          style={styles.input}
          placeholder="Release Date"
          value={releaseDate}
          onChangeText={setReleaseDate}
        />
        <Button
          title={view === 'edit' ? 'Update' : 'Add'}
          onPress={view === 'edit' ? handleUpdate : handleAdd}
        />
        <Button title="Cancel" onPress={() => setView('list')} />
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search by title"
        value={searchedText}
        onChangeText={setSearchedText}
      />
      <Button title="Add Film" onPress={() => setView('add')} />
      {filteredFilms.length === 0 ? (
        <Text style={styles.noFilms}>No films found.</Text>
      ) : (
        <ScrollView>{filteredFilms.map(renderFilm)}</ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, marginTop: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 10,
    padding: 8,
    borderRadius: 5,
  },
  filmContainer: {
    marginBottom: 10,
    backgroundColor: '#f4f4f4',
    padding: 10,
    borderRadius: 5,
  },
  filmContent: { marginBottom: 10 },
  titleText: { fontSize: 18, fontWeight: 'bold' },
  voteText: { color: '#666' },
  overviewText: { color: '#666', marginVertical: 5 },
  releaseText: { color: '#666' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  noFilms: { textAlign: 'center', marginTop: 20 },
  formTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});
