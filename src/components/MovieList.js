import React, { useState } from "react";
import MovieCard from "./MovieCard";
import AddMovie from "./addMovie";
import Filter from "./Filter";
import { Link } from "react-router-dom";

function MovieList() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A skilled thief enters people's dreams to steal secrets.",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 9,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space.",
      posterURL: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      rating: 8.5,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: movies.length + 1 }]);
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      m.rating >= filterRate
  );

  return (
    <div className="movie-list">
      <Filter setFilterTitle={setFilterTitle} setFilterRate={setFilterRate} />
      <AddMovie addMovie={addMovie} />

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="movie-link"
          >
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
