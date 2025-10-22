import React, { useState } from 'react';

function AddMovie({ addMovie }) {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    // Basic validation
    if (!newMovie.title || !newMovie.posterURL || !newMovie.rating) {
      alert('Please fill in the title, poster URL, and rating!');
      return;
    }

    // Call the function from App.js
    addMovie({ ...newMovie, rating: Number(newMovie.rating) });

    // Reset form
    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: '',
    });
  };

  return (
    <div style={styles.container}>
      <input
        name="title"
        placeholder="Title"
        value={newMovie.title}
        onChange={handleChange}
        style={styles.input}
      />
      <input
        name="description"
        placeholder="Description"
        value={newMovie.description}
        onChange={handleChange}
        style={styles.input}
      />
      <input
        name="posterURL"
        placeholder="Poster URL"
        value={newMovie.posterURL}
        onChange={handleChange}
        style={styles.input}
      />
      <input
        name="rating"
        placeholder="Rating (0–5)"
        type="number"
        value={newMovie.rating}
        onChange={handleChange}
        style={styles.input}
      />
      <button onClick={handleAdd} style={styles.button}>
        ➕ Add Movie
      </button>
    </div>
  );
}

const styles = {
  container: { marginBottom: '30px' },
  input: {
    margin: '5px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '10px 15px',
    borderRadius: '8px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
  },
};

export default AddMovie;
