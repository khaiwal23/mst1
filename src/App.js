import React, { useState } from "react";

function App() {

  const movies = [
    { id: 1, name: "Inception", year: 2010, description: "Dream based sci-fi movie." },
    { id: 2, name: "Avengers Endgame", year: 2019, description: "Marvel superheroes fight Thanos." },
    { id: 3, name: "Interstellar", year: 2014, description: "Space exploration to save humanity." },
    { id: 4, name: "The Dark Knight", year: 2008, description: "Batman vs Joker." },
    { id: 5, name: "Spider-Man No Way Home", year: 2021, description: "Multiverse Spider-Man movie." }
  ];

  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div style={{padding:"20px"}}>
      <h1>Movie Listing App</h1>

      {movies.map(movie => (
        <div key={movie.id}>
          <button onClick={() => setSelectedMovie(movie)}>
            {movie.name}
          </button>
        </div>
      ))}

      {selectedMovie && (
        <div>
          <h2>Movie Details</h2>
          <p>Name: {selectedMovie.name}</p>
          <p>Year: {selectedMovie.year}</p>
          <p>Description: {selectedMovie.description}</p>
        </div>
      )}
    </div>
  );
}

export default App;


