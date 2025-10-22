import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const movies = [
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
    posterURL: "https://m.media-amazon.com/images/I/71n58UoZCkL._AC_SY679_.jpg",
    rating: 8.5,
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
  },
];

function MovieDescription() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div className="movie-description">
      <h1>{movie.title}</h1>
      <p className="desc-text">{movie.description}</p>
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title={movie.title}
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <br />
      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅️ Back to Home
      </button>
    </div>
  );
}

export default MovieDescription;
