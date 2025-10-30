import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function Search({ navigation }: any) {
  const [films, setFilms] = useState<any[]>([]);
  const [searchedText, setSearchedText] = useState('');
  const [view, setView] = useState<'list' | 'add' | 'edit'>('list');
  const [editId, setEditId] = useState<number | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [voteAverage, setVoteAverage] = useState('');
  const [overview, setOverview] = useState('');
  const [releaseDate, setReleaseDate] = useState('');

  // Filtered list for search
  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(searchedText.toLowerCase())
  );

  // --- CRUD functions ---
  const resetForm = () => {
    setTitle('');
    setVoteAverage('');
    setOverview('');
    setReleaseDate('');
    setEditId(null);
  };

  const addFilm = () => {
    if (!title.trim()) {
      alert('Title is required');
      return;
    }
    const newFilm = {
      id: films.length ? Math.max(...films.map(f => f.id)) + 1 : 1,
      title: title.trim(),
      vote_average: parseFloat(voteAverage) || 0,
      overview: overview.trim() || 'No description',
      release_date: releaseDate.trim() || 'Unknown',
    };
    setFilms(prev => [...prev, newFilm]);
    resetForm();
    setSearchedText('');
    setView('list');
  };

  const updateFilm = () => {
    if (!editId || !title.trim()) {
      alert('Title is required');
      return;
    }
    const updatedFilm = {
      id: editId,
      title: title.trim(),
      vote_average: parseFloat(voteAverage) || 0,
      overview: overview.trim() || 'No description',
      release_date: releaseDate.trim() || 'Unknown',
    };
    setFilms(prev => prev.map(f => (f.id === editId ? updatedFilm : f)));
    resetForm();
    setView('list');
  };

  const deleteFilm = (id: number) => {
    setFilms(prev => prev.filter(f => f.id !== id));
  };

  const startEdit = (film: any) => {
    setTitle(film.title);
    setVoteAverage(film.vote_average.toString());
    setOverview(film.overview);
    setReleaseDate(film.release_date);
    setEditId(film.id);
    setView('edit');
  };

  // --- Render a single film item ---
  const renderFilm = (film: any) => (
    <View key={film.id} style={styles.filmContainer}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Details', { film })}
        style={styles.filmContent}
      >
        <Text style={styles.titleText}>{film.title}</Text>
        <Text style={styles.voteText}>Rating: {film.vote_average}</Text>
        <Text numberOfLines={2} style={styles.overviewText}>{film.overview}</Text>
        <Text style={styles.releaseText}>Released: {film.release_date}</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <Button title="Update" onPress={() => startEdit(film)} />
        <Button title="Delete" color="red" onPress={() => deleteFilm(film.id)} />
      </View>
    </View>
  );

  // --- Render list view ---
  const renderList = () => (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search by title"
        value={searchedText}
        onChangeText={setSearchedText}
      />
      <Button title="Add Film" onPress={() => setView('add')} />

      {filteredFilms.length === 0 ? (
        <Text style={styles.noFilms}>
          {films.length === 0 ? 'No films. Add one!' : 'No films match your search.'}
        </Text>
      ) : (
        <ScrollView style={styles.list}>
          {filteredFilms.map(film => renderFilm(film))}
        </ScrollView>
      )}
    </View>
  );

  // --- Render add/edit form ---
  const renderForm = (isEdit: boolean) => (
    <ScrollView style={styles.container}>
      <Text style={styles.formTitle}>{isEdit ? 'Edit Film' : 'Add Film'}</Text>
      <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput
        style={styles.input}
        placeholder="Rating (e.g., 8.5)"
        value={voteAverage}
        onChangeText={setVoteAverage}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Overview"
        value={overview}
        onChangeText={setOverview}
        multiline
      />
      <TextInput
        style={styles.input}
        placeholder="Release Date (e.g., 2023-01-01)"
        value={releaseDate}
        onChangeText={setReleaseDate}
      />
      <Button title={isEdit ? 'Update' : 'Add'} onPress={isEdit ? updateFilm : addFilm} />
      <Button title="Cancel" onPress={() => setView('list')} />
    </ScrollView>
  );

  // --- Render main ---
  return view === 'add' ? renderForm(false) : view === 'edit' ? renderForm(true) : renderList();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    marginTop: 20,
  },
  input: {
    height: 40,
    borderColor: '#000',
    borderWidth: 1,
    marginBottom: 10,
    paddingLeft: 8,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  noFilms: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
  list: {
    marginTop: 10,
  },
  filmContainer: {
    flexDirection: 'column',
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
  },
  filmContent: {
    marginBottom: 10,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  voteText: {
    fontSize: 16,
    color: '#666',
  },
  overviewText: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
  releaseText: {
    fontSize: 14,
    color: '#666',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
