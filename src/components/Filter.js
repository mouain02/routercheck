import React from 'react';

function Filter({ setFilterTitle, setFilterRate }) {
  return (
    <div style={styles.filterContainer}>
      <input
        type="text"
        placeholder="Search by title..."
        onChange={(e) => setFilterTitle(e.target.value)}
        style={styles.input}
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Min rating"
        onChange={(e) => setFilterRate(Number(e.target.value))}
        style={styles.input}
      />
    </div>
  );
}

const styles = {
  filterContainer: {
    marginBottom: '20px',
  },
  input: {
    margin: '5px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  },
};

export default Filter;
