// app/context/FilmContext.tsx
import React, {
  createContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';

export interface Film {
  id: number;
  title: string;
  vote_average: number;
  overview: string;
  release_date: string;
}

export interface FilmContextType {
  films: Film[];
  addFilm: (film: Film) => void;
  updateFilm: (id: number, updatedFilm: Film) => void;
  deleteFilm: (id: number) => void;
}

export const FilmContext = createContext<FilmContextType>({
  films: [],
  addFilm: () => {},
  updateFilm: () => {},
  deleteFilm: () => {},
});

interface FilmProviderProps {
  children: ReactNode;
}

export const FilmProvider: React.FC<FilmProviderProps> = ({ children }) => {
  const [films, setFilms] = useState<Film[]>([]);

  const addFilm = useCallback((film: Film) => {
    setFilms(prev => [...prev, film]);
  }, []);

  const updateFilm = useCallback((id: number, updatedFilm: Film) => {
    setFilms(prev => prev.map(f => (f.id === id ? updatedFilm : f)));
  }, []);

  const deleteFilm = useCallback((id: number) => {
    setFilms(prev => prev.filter(f => f.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      films,
      addFilm,
      updateFilm,
      deleteFilm,
    }),
    [films, addFilm, updateFilm, deleteFilm]
  );

  return <FilmContext.Provider value={value}>{children}</FilmContext.Provider>;
};
