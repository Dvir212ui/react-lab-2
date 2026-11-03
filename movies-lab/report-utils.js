export const getDirectorLine = movie => `Director:${movie.director.name}`;//added .name to the path

export const getShortMovies = movies =>
  movies.filter(movie => movie.duration < 100);//deleted the {} here, could also return with {}

export const findByTitle = (movies, title) =>
  movies.find(movie => movie.title === title);//changed from movies.filter to movies.find


export const getOscarsLine = movie => `Oscars: ${movie.awards?.oscars ?? 0}`;//added ? to check for awards and ?? for default return value


export const sortByYear = movies => [...movies].sort((a, b) => a.year - b.year);//added a copy to be sorted instead of the original array


export const markAsWatched = (movies, id) => {
  const movie = movies.find(movie => movie.id === id);
  movie.watched = true;
  return movies;
};

export const renameActor = (movie, index, newName) => {
  const copy = { ...movie };
  copy.cast[index].name = newName;
  return copy;
};